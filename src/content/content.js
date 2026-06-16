// content.js
// Only initialize if not already initialized
if (!window.elementInspector) {
    class ElementInspector {
        constructor() {
            this.isActive = false;
            this.selectedElements = new Set();
            this.highlightedElement = null;
            this.currentPort = null;
            this.isRecording = false;
            this.recordedActions = [];
            this.recordingHandlers = {};
        }

        init() {
            // Add styles for highlighting if you haven't already
            const style = document.createElement('style');
            style.textContent = `
                .genai-highlight {
                    outline: 2px solid var(--color-primary, #ff6b2b) !important;
                    outline-offset: 1px !important;
                    cursor: crosshair !important;
                }
                .genai-selected {
                    outline: 2px dashed var(--color-primary, #ff6b2b) !important;
                    outline-offset: 1px !important;
                    background-color: rgba(255, 107, 43, 0.1) !important;
                }
            `;
            document.head.appendChild(style);

            // Bind event handlers
            this.handleMouseOver = this.handleMouseOver.bind(this);
            this.handleMouseOut = this.handleMouseOut.bind(this);
            this.handleClick = this.handleClick.bind(this);

            // Setup connection listener
            chrome.runtime.onConnect.addListener(this.handleConnection.bind(this));

            // Listen for one-off messages
            chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
                try {
                    switch (message.type) {
                        case 'CLEAR_SELECTION':
                            // Remove highlight from all selected elements
                            this.selectedElements.forEach(element => {
                                element.classList.remove('genai-selected');
                                element.classList.remove('genai-highlight');
                            });
                            this.selectedElements.clear();
                            this.highlightedElement = null;
                            sendResponse({ success: true });
                            break;

                        case 'CLEANUP':
                            this.cleanup();
                            sendResponse({ success: true });
                            break;

                        default:
                            // no-op
                            break;
                    }
                    return true; // Indicate async
                } catch (error) {
                    console.error('Error handling message:', error);
                    sendResponse({ error: error.message });
                    return true;
                }
            });
        }

        handleConnection(port) {
            this.currentPort = port;
            
            port.onMessage.addListener((message) => {
                if (message.type === 'TOGGLE_INSPECTOR') {
                    if (!this.isActive) {
                        this.startInspecting();
                    } else {
                        this.stopInspecting();
                    }
                    port.postMessage({ 
                        type: 'INSPECTOR_STATE', 
                        isActive: this.isActive,
                        hasContent: this.selectedElements.size > 0 
                    });
                } else if (message.type === 'START_RECORDING') {
                    this.startRecording();
                } else if (message.type === 'STOP_RECORDING') {
                    this.stopRecording();
                } else if (message.type === 'CLEANUP') {
                    this.cleanup();
                }
            });

            port.onDisconnect.addListener(() => {
                this.cleanup();
                this.currentPort = null;
            });
        }

        startInspecting() {
            this.isActive = true;
            document.addEventListener('mouseover', this.handleMouseOver);
            document.addEventListener('mouseout', this.handleMouseOut);
            document.addEventListener('click', this.handleClick, true);
            document.body.style.cursor = 'crosshair';
        }

        stopInspecting() {
            this.isActive = false;
            document.removeEventListener('mouseover', this.handleMouseOver);
            document.removeEventListener('mouseout', this.handleMouseOut);
            document.removeEventListener('click', this.handleClick, true);
            document.body.style.cursor = '';

            if (this.highlightedElement) {
                this.highlightedElement.classList.remove('genai-highlight');
                this.highlightedElement = null;
            }
        }

        handleMouseOver(event) {
            if (!this.isActive) return;
            
            event.preventDefault();
            event.stopPropagation();
            
            if (this.highlightedElement) {
                this.highlightedElement.classList.remove('genai-highlight');
            }
            
            this.highlightedElement = event.target;
            this.highlightedElement.classList.add('genai-highlight');
        }

        handleMouseOut(event) {
            if (!this.isActive) return;
            
            event.preventDefault();
            event.stopPropagation();
            
            if (this.highlightedElement) {
                this.highlightedElement.classList.remove('genai-highlight');
                this.highlightedElement = null;
            }
        }

        handleClick(event) {
            if (!this.isActive) return;
            
            event.preventDefault();
            event.stopPropagation();
            
            const element = event.target;

            // Toggle selection for multi-element usage
            if (this.selectedElements.has(element)) {
                // If already selected, unselect it
                this.selectedElements.delete(element);
                element.classList.remove('-selected');
            } else {
                // Otherwise add it
                this.selectedElements.add(element);
                element.classList.add('genai-selected');
            }

            // Build aggregated DOM content from all selected elements
            const domContent = Array.from(this.selectedElements)
                .map(el => el.outerHTML)
                .join('\n');

            console.log('[content.js] Built snippet (string?):', domContent);
            console.log('[content.js] Type is:', typeof domContent); 


            // Send updated content to the extension (background)
            chrome.runtime.sendMessage({
                type: 'SELECTED_DOM_CONTENT',
                content: domContent
            });
        }

        cleanup() {
            this.stopInspecting();
            if (this.isRecording) {
                this.stopRecording();
            }
            this.selectedElements.forEach(element => {
                element.classList.remove('genai-selected');
            });
            this.selectedElements.clear();
        }

        startRecording() {
            this.isRecording = true;
            this.recordedActions = [];
            console.log('🔴 Recording started');

            // Create handlers with 'this' context
            this.recordingHandlers.click = this.trackClick.bind(this);
            this.recordingHandlers.input = this.trackInput.bind(this);
            this.recordingHandlers.change = this.trackChange.bind(this);
            this.recordingHandlers.submit = this.trackSubmit.bind(this);

            // Add event listeners
            document.addEventListener('click', this.recordingHandlers.click, true);
            document.addEventListener('input', this.recordingHandlers.input, true);
            document.addEventListener('change', this.recordingHandlers.change, true);
            document.addEventListener('submit', this.recordingHandlers.submit, true);
        }

        stopRecording() {
            this.isRecording = false;
            console.log('⏹️ Recording stopped. Recorded actions:', this.recordedActions.length);

            // Remove event listeners
            if (this.recordingHandlers.click) {
                document.removeEventListener('click', this.recordingHandlers.click, true);
            }
            if (this.recordingHandlers.input) {
                document.removeEventListener('input', this.recordingHandlers.input, true);
            }
            if (this.recordingHandlers.change) {
                document.removeEventListener('change', this.recordingHandlers.change, true);
            }
            if (this.recordingHandlers.submit) {
                document.removeEventListener('submit', this.recordingHandlers.submit, true);
            }
        }

        getElementPath(element) {
            const path = [];
            while (element && element !== document.body) {
                let index = 0;
                let sibling = element.previousElementSibling;
                while (sibling) {
                    if (sibling.tagName === element.tagName) index++;
                    sibling = sibling.previousElementSibling;
                }
                const tag = element.tagName.toLowerCase();
                const id = element.id ? `#${element.id}` : '';
                const cls = element.className ? `.${element.className.split(' ').join('.')}` : '';
                path.unshift(`${tag}${id}${cls}:nth-of-type(${index + 1})`);
                element = element.parentElement;
            }
            return path.join(' > ');
        }

        trackClick(event) {
            if (!this.isRecording) return;
            const target = event.target;
            const action = {
                type: 'CLICK',
                selector: target.id || target.className || target.tagName.toLowerCase(),
                tag: target.tagName.toLowerCase(),
                text: target.textContent?.substring(0, 100) || '',
                timestamp: new Date().toISOString()
            };
            this.recordedActions.push(action);
            console.log('📝 Recorded action:', action);
        }

        trackInput(event) {
            if (!this.isRecording) return;
            const target = event.target;
            if (target.tagName.toLowerCase() === 'input' || target.tagName.toLowerCase() === 'textarea') {
                const action = {
                    type: 'INPUT',
                    selector: target.id || target.name || target.className || '',
                    value: target.value?.substring(0, 100) || '',
                    label: target.placeholder || target.labels?.[0]?.textContent || '',
                    timestamp: new Date().toISOString()
                };
                this.recordedActions.push(action);
                console.log('📝 Recorded input:', action);
            }
        }

        trackChange(event) {
            if (!this.isRecording) return;
            const target = event.target;
            if (target.tagName.toLowerCase() === 'select') {
                const action = {
                    type: 'SELECT',
                    selector: target.id || target.name || '',
                    value: target.value || '',
                    label: target.options[target.selectedIndex]?.text || '',
                    timestamp: new Date().toISOString()
                };
                this.recordedActions.push(action);
                console.log('📝 Recorded select:', action);
            }
        }

        trackSubmit(event) {
            if (!this.isRecording) return;
            const target = event.target;
            const action = {
                type: 'SUBMIT',
                selector: target.id || target.className || '',
                timestamp: new Date().toISOString()
            };
            this.recordedActions.push(action);
            console.log('📝 Recorded submit:', action);
        }
    }

    // Initialize and store in window object
    window.elementInspector = new ElementInspector();
    window.elementInspector.init();
}
