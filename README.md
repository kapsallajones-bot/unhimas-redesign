# UNHIMAS Redesign

An independent, responsive bilingual website concept for the University Institute of Management and Sciences (UNHIMAS). The project is built with plain HTML, CSS, and JavaScript; it has no build step or package dependencies.

## Project inspiration and sources

The redesign was inspired by the public UNHIMAS website at [unhimas.com](https://unhimas.com/). Its institutional information, programs, campus life, and student stories informed the content and visual direction of this project.

The UNHIMAS name and logo, along with photographs and other materials sourced from the public website, remain the property of their respective rights holders. Their inclusion here does not grant permission to reuse or redistribute them. Obtain authorization from the rights holders before using those materials elsewhere. This independent project is not an official UNHIMAS website and is not endorsed by the institution.

## Project structure

```text
.
├── index.html          Homepage
├── about.html          Institution overview
├── admission.html      Admission information and application guidance
├── blog.html           Campus news and events
├── campus-tour.html    Campus and student life
├── contact.html        Contact information and inquiry form
├── faculty.html        Faculty overview
├── programs.html       Program catalog and filters
├── script.js           Shared language, navigation, and form interactions
├── style.css           Shared responsive styles
├── assets/
│   ├── unhimas.jpg     UNHIMAS logo asset
│   └── site-images/    Local campus and student-life photographs
├── .editorconfig       Editor defaults for consistent formatting
├── LICENSE             All-rights-reserved notice
└── README.md
```

## Run locally

Open `index.html` in a modern browser, or start a local static server from the project directory:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>. Python is only needed for the optional local server; there is no install or build step.

## Features

- English and French interface with a first-visit language chooser and a saved language preference.
- Responsive layouts, mobile navigation, keyboard skip links, and reduced-motion support.
- Program filtering by degree level.
- Application and contact forms that prepare WhatsApp messages for the user to review and send.
- Newsletter form that opens a prefilled email draft. There is no subscription backend; the user must send the draft to submit a request.
- Local copies of the images used by the site.

Google Fonts are loaded from Google Fonts when an internet connection is available; system font fallbacks are provided.

## Checks

Check the shared JavaScript syntax with:

```powershell
node --check script.js
```

No automated test suite or package manager is configured. Verify page navigation, language switching, forms, and program filters in a browser when making changes.

## License

The original project code and documentation are all rights reserved. Third-party branding, photographs, and content are excluded. See [LICENSE](./LICENSE) for details.
