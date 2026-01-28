# VZ AI Browser Extension - Project Prompt

## Project Overview
**VZ AI Browser Extension for Code Generation** is a modern browser extension that serves as an AI-powered code generation assistant. It integrates multiple AI APIs (OpenAI, Groq, TestLeaf) to generate test automation code and provide intelligent code suggestions with a beautiful, professional UI.

**Version:** 1.0  
**Target:** Chrome/Chromium-based browsers (Manifest v3)

---

## Core Features

### 1. **Multi-API Integration**
- **OpenAI API** - GPT-based code generation
- **Groq API** - Fast alternative AI provider
- **TestLeaf API** - Specialized test automation code generation
- Seamless provider switching via settings panel

### 2. **Code Generation & Syntax Highlighting**
- Real-time code generation with streaming responses
- Syntax highlighting for multiple languages (TypeScript, Gherkin, etc.)
- Markdown rendering with code block support
- Copy-to-clipboard functionality for generated code

### 3. **User Interface Components**
- **Tabbed Interface:**
  - Code Generator (Chat) tab - Main chat/generation interface
  - Settings tab - API configuration and preferences
- **Side Panel:** Persistent UI accessible from browser action
- **Responsive Design:** Works across different screen sizes
- **Dark Theme:** Professional dark UI with customizable color scheme

### 4. **Configuration Management**
- Secure API key storage (browser storage API)
- Model selection per provider
- Color theme customization
- Settings persistence

---

## Project Structure

```
ai-extension/
├── manifest.json                    # Extension configuration (Manifest v3)
├── bg.js                           # Service Worker background script
├── panel.html                       # Main UI (side panel)
├── PROJECT_PROMPT.md               # This file
│
├── assets/
│   └── images/
│       └── AIAGent.png             # Extension icon
│
├── lib/                            # Third-party libraries
│   ├── marked/
│   │   └── marked.min.js           # Markdown parser
│   └── prism/
│       ├── prism.js                # Code syntax highlighting
│       ├── prism-typescript.js      # TypeScript language support
│       ├── prism-gherkin-min.js     # Gherkin (BDD) language support
│       └── prism-tomorrow.css       # Syntax highlighting theme
│
└── src/
    ├── config/
    │   ├── appConfig.js            # App configuration (colors, branding)
    │   └── configUtils.js          # Configuration utilities
    │
    ├── content/
    │   └── content.js              # Content script for page injection
    │
    ├── scripts/
    │   ├── chat.js                 # Chat/generation logic
    │   ├── popup.js                # Popup UI interactions
    │   ├── tabs.js                 # Tab switching logic
    │   ├── prompts.js              # Predefined prompts for generation
    │   ├── init-colors.js           # Color initialization script
    │   ├── init-config.js           # Config initialization script
    │   └── api/
    │       ├── openai-api.js       # OpenAI integration
    │       ├── groq-api.js         # Groq integration
    │       └── testleaf-api.js     # TestLeaf integration
    │
    └── styles/
        ├── styles.css              # Global styles
        ├── sidepanel.css           # Side panel specific styles
        ├── chat.css                # Chat interface styles
        └── vars.css                # CSS variables/custom properties
```

---

## File Responsibilities

### Core Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension metadata, permissions, and configuration |
| `bg.js` | Service Worker - handles background tasks and API communication |
| `panel.html` | HTML structure for the side panel UI |

### Configuration
| File | Purpose |
|------|---------|
| `src/config/appConfig.js` | Color scheme and branding configuration |
| `src/config/configUtils.js` | Utilities for managing stored configuration |

### Scripts
| File | Purpose |
|------|---------|
| `src/scripts/chat.js` | Core chat and code generation logic |
| `src/scripts/popup.js` | UI event handlers and interactions |
| `src/scripts/tabs.js` | Tab navigation and switching |
| `src/scripts/prompts.js` | Pre-built prompts for various scenarios |
| `src/scripts/init-colors.js` | Initializes color scheme from appConfig |
| `src/scripts/init-config.js` | Loads configuration on startup |

### API Integrations
| File | Purpose |
|------|---------|
| `src/scripts/api/openai-api.js` | OpenAI API client (GPT models) |
| `src/scripts/api/groq-api.js` | Groq API client (fast inference) |
| `src/scripts/api/testleaf-api.js` | TestLeaf API client (specialized) |

### Styling
| File | Purpose |
|------|---------|
| `src/styles/vars.css` | CSS custom properties (colors, spacing, fonts) |
| `src/styles/styles.css` | Global application styles |
| `src/styles/sidepanel.css` | Side panel-specific styling |
| `src/styles/chat.css` | Chat interface and message styling |

---

## Key Technologies

### Browser APIs
- **Manifest V3** - Modern extension architecture
- **Service Workers** - Background processing
- **Storage API** - Persistent data storage
- **Side Panel API** - Modern side panel UI

### Libraries
- **Marked** - Markdown to HTML conversion
- **Prism** - Syntax highlighting for code blocks
- **Font Awesome** - Icon library (CDN)

### Programming Languages
- **JavaScript (ES6+)** - Core extension logic
- **HTML5** - UI structure
- **CSS3** - Styling with custom properties

---

## Configuration & Customization

### Color Scheme (appConfig.js)
The extension uses a customizable color scheme with the following key colors:

```javascript
colors: {
  primary: '#ff6b2b',           // Orange - Primary accent
  primaryLight: '#234067',      // Dark blue - Secondary
  accent: 'rgb(43, 116, 142)',  // Teal - Highlights
  success: '#920c2e',           // Dark red - Success states
  darkBg: '#2a2a2a',           // Dark background
  panelBg: '#3a3a3a'           // Panel background
}
```

### Permissions Required
```json
"permissions": ["storage", "activeTab", "scripting", "tabs", "sidePanel"]
"host_permissions": ["<all_urls>"]
```

---

## API Setup

### OpenAI Integration
- Requires OpenAI API key
- Supports GPT-3.5, GPT-4, and other models
- Configured in settings panel

### Groq Integration
- Requires Groq API key
- Fast inference alternative
- Model selection available

### TestLeaf Integration
- Specialized API for test automation
- Requires TestLeaf credentials
- Optimized for BDD/Gherkin syntax

---

## Installation & Setup

1. **Clone the repository**
   ```
   git clone [repository-url]
   cd ai-extension
   ```

2. **Load the extension in Chrome**
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the project folder

3. **Configure API Keys**
   - Click the extension icon to open the side panel
   - Go to "Settings" tab
   - Enter your API keys for desired providers

4. **Start generating code**
   - Use the "Code Generator" tab to create code
   - Select your preferred AI provider
   - Enter prompts and receive generated code

---

## Development Guidelines

### Code Organization
- Keep API logic separate in `/api` folder
- UI interactions in main scripts (`chat.js`, `popup.js`)
- Styling organized by component/feature
- Configuration centralized in `config/` folder

### Best Practices
- Use ES6 modules where possible
- Store sensitive data in browser storage (not localStorage for security)
- Use CSS custom properties for theming
- Implement error handling for API calls
- Log important events for debugging

### Extending the Extension
- Add new API providers in `src/scripts/api/`
- Create new prompt templates in `src/scripts/prompts.js`
- Add UI components in `panel.html`
- Define styles in appropriate CSS files in `src/styles/`

---

## Future Enhancement Ideas

1. **Features**
   - User prompt history/favorites
   - Code snippet library management
   - Template creation and reuse
   - Export conversation history

2. **Integrations**
   - Additional AI providers (Claude, Anthropic, etc.)
   - GitHub integration for repository context
   - IDE/Editor plugins

3. **UX Improvements**
   - Keyboard shortcuts
   - Voice input support
   - Real-time collaboration
   - Dark/Light theme toggle

4. **Capabilities**
   - Code review and refactoring
   - Bug detection and fixing
   - Documentation generation
   - Unit test generation

---

## Security Considerations

- API keys stored securely using Chrome Storage API
- No sensitive data in localStorage
- Content script isolation to prevent injection attacks
- Service Worker handles external API communication
- All external requests validated

---

## Support & Maintenance

- **Bug Reports:** Report issues in the project repository
- **Feature Requests:** Submit enhancement proposals
- **Documentation:** Keep code comments and this prompt updated
- **Version Control:** Follow semantic versioning for releases

---

## License
[Specify your license here]

---

**Last Updated:** January 2026  
**Project Status:** Active Development
