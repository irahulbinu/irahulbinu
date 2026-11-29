# Rahul Binu | Software Engineer Portfolio

The Engineer's Digital Space — a React.js portfolio with a persistent responsive application shell, interactive career and project explorers, engineering map, developer terminal and command palette.

## Technology stack

- React 18 and JavaScript (JSX), not TypeScript
- Vite development server and production bundler
- Plain CSS, SVG visualizations, browser APIs and React hooks
- No backend, database, paid APIs or environment variables needed

## Local setup

Install Node.js 22 LTS (or another version supported by Vite 6) and npm. Extract the ZIP, open the `rahul-binu-react` folder in VS Code or IntelliJ IDEA, then run these commands in the project terminal:

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (normally http://localhost:5173). `npm start` is an alias for the development server. Source changes appear through hot module replacement.

## Production build

```bash
npm run build
npm run preview
```

Vite produces `dist/`; deploy that folder to a static web host. `npm run preview` serves the built site locally (normally http://localhost:4173). It is not a production server. The generated `dist/` and `node_modules/` directories are excluded from Git and from this source ZIP.

## Folder structure

```text
rahul-binu-react/
  public/
    favicon.svg                      # Custom RB identity
    resume.pdf                       # Downloadable profile-based resume
    THIRD-PARTY-LICENSES.txt
  src/
    components/
      common/                        # Icons, UI primitives and dialogs
      navigation/                    # Desktop sidebar and mobile navigation
      command-palette/               # Keyboard-accessible search and commands
      terminal/                      # Interactive developer terminal
      visualizations/                # System map and project diagrams
    data/
      data.js                        # Central professional content and settings
    hooks/
      useNavigation.js               # Hash-based client-side navigation
    sections/
      Overview.jsx
      Experience.jsx
      Projects.jsx
      Engineering.jsx
      About.jsx
    styles/
      main.css                       # Design tokens, layouts and responsive styles
    App.jsx                          # Application state and view/overlay routing
    main.jsx                         # React entry point
  .editorconfig
  .gitignore
  .nvmrc
  .prettierrc.json
  index.html                         # Vite HTML entry and metadata
  package.json                       # Scripts and dependencies
  vite.config.js                     # Build configuration
  README.md
```

## Customize the portfolio

- Edit `src/data/data.js` to change your profile, social links, employment, education, projects, technical skills and engineering principles.
- Add genuine project screenshots to `public/` and set the corresponding `projects[].screenshots` entries (`src`, `alt`, optional `caption`).
- Replace `public/resume.pdf` with your approved original resume when available.
- Add the confirmed GitHub URL to the GitHub entry in `socialLinks`; it is currently unconfigured.
- Modify the CSS variables at the start of `src/styles/main.css` to change the visual system.
- Update `index.html` to change the public SEO metadata.

## Interactions

- Five views: Overview, Experience, Projects, Engineering, About
- Clickable career timeline and 19-technology explorer
- Four projects, including the Kovil case study with eight modules and two workflows
- Ctrl+K / Cmd+K command palette with keyboard and touch navigation
- Developer terminal: `help`, `about`, `skills`, `experience`, `projects`, `contact`, `clear`
- Contact overlay, LinkedIn and email links, PDF download
- Responsive navigation, reduced motion support, focus indicators and native dialogs

## Publication and verification notes

This source edition preserves the portfolio delivered previously, rather than replacing it with a new design. It uses the supplied portfolio brief; the original repository, original CV, Kovil PDF and GitHub URL were not supplied. The resume was generated from the profile. Project diagrams are conceptual, not product screenshots. Unknown client information, implementation details and metrics are not invented. Review these details before publication.

The earlier bundled version was tested in Chromium at 360, 390, 768, 1024 and 1440px. This edition contains only editable source and public assets; the Vite install and build require npm registry access. No dependency lockfile is included because dependencies could not be installed in the delivery environment. Run `npm install` to generate `package-lock.json` and commit that file for reproducible installations.
# irahulbinu
