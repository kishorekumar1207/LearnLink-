# LearnLink

> Find the gap. Close it. Prove it.

LearnLink is a student learning-support prototype. It helps students take short quizzes in Math, Science, and English, identify topics that need more work, access recommended learning resources and study notes, request mentor or learning-material support, and compare learning progress.

**Preservation note:** This repository is a structural organization of the supplied LearnLink prototype. The original project concept, interface content, quiz data, sample records, calculations, and application behaviour have been retained. The untouched uploaded HTML is preserved at `docs/original-prototype.html` for comparison.

## Problem statement

Students may need help identifying specific learning gaps and finding suitable learning resources or support. LearnLink's prototype brings quizzes, topic-level results, learning resources, support requests, and progress comparison together in one interface.

## Objectives

- Let a student begin a learning journey by entering a name and grade.
- Provide short quizzes in Math, Science, and English.
- Show scores and topic-level performance.
- Identify topics that need more practice based on quiz results.
- Link students to subject resources and provide downloadable study notes.
- Let students request a mentor or learning materials.
- Let volunteers register as mentors or donors.
- Provide a QR code for opening the deployed application.
- Let students compare quiz results and submit feedback.

## Features in the supplied prototype

- Student name and grade entry.
- Math, Science, and English quizzes.
- Pre-quiz and retake/post-quiz flows.
- Score calculation and topic-level breakdown.
- Weak-topic identification and priority labels.
- Khan Academy subject links.
- Downloadable topic study notes.
- Mentor and donor registration.
- Support requests with matching against locally listed volunteers.
- Request status and manual resolve action.
- Before/after progress comparison.
- Support feedback form.
- QR code generation and configurable deployed URL.
- In-app browser guidance for opening the site in a regular browser.
- Browser local storage for the prototype's saved state.

## Technology stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`
- [QRCode.js](https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js) via CDN
- [Google Fonts – Sora](https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap) via CDN
- Khan Academy links for external learning resources

No framework, package manager, backend, or database is required by the supplied prototype.

## Repository structure

```text
LearnLink/
├── index.html
├── README.md
├── .gitignore
├── CONTRIBUTING.md
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── app.js
├── assets/
│   ├── images/
│   └── icons/
└── docs/
    ├── original-prototype.html
    ├── project-overview.md
    ├── features.md
    └── screenshots/
```

## Run locally

The prototype is a static website.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, from the repository directory run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

The QR-code library and Sora font are loaded from external CDNs, so those resources require an internet connection. Core page files are local.

## Usage

1. Open the home page.
2. Enter a name and grade to begin.
3. Choose Math, Science, or English and complete a quiz.
4. Review the score and topic-level results.
5. Open recommendations or study materials.
6. Submit a support request if a mentor or learning materials are needed.
7. Register as a volunteer through the Volunteer page.
8. Retake a quiz to create a post-quiz result and view progress comparison.
9. Configure the deployed LearnLink address on the home page if the QR code should point to a hosted site.

## Screenshots

Add screenshots of the existing application interface to `docs/screenshots/`. No screenshots are included in this repository package, and no interface redesign has been performed.

## Deployment

The project can be hosted as a static site on a service such as GitHub Pages or Netlify.

- Publish the repository or its root directory as a static site.
- Ensure `index.html`, `css/`, and `js/` are included in the published directory.
- Set the deployed URL in the application's home page so the generated QR code points to the live site.
- Check the hosted site and QR link after deployment.

The prototype includes a `LIVE_URL` configuration constant in `js/data.js` and a URL field on the home page. The original URL field behaviour is retained.

## Data storage and current limitations

- Student details, quiz attempts, volunteer entries, support requests, feedback, and the configured URL are stored in the browser's `localStorage` under the key `ll`.
- Data is browser/device-local; it is not synchronized between users or devices.
- The supplied implementation does not include authentication, a server API, a shared database, or a remote admin service.
- Volunteer matching uses the volunteer records available in the local application state.
- Sample volunteer contact values in the original prototype are example records.
- The QR code depends on the external QRCode.js CDN.
- A browser with local storage disabled or unavailable may not retain progress.

These are characteristics of the supplied prototype, not claims about a production backend.

## Future scope

The following are possible future enhancements only; they are **not implemented features** of this repository:

- Shared server-side storage and cross-device synchronization.
- Secure user accounts and authentication.
- A real mentor communication and scheduling workflow.
- An administrative interface backed by a server.
- Automated browser tests and continuous integration.

Any future enhancement should be planned separately and should not silently change the existing project scope.

## License

No license has been selected or supplied with the prototype. The repository therefore does not include a `LICENSE` file. Choose a license before making the repository public. For example, MIT is a permissive option, but the project owner must decide and add the chosen license text.

## Contribution

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Original source preservation

The original uploaded single-file prototype is retained at [`docs/original-prototype.html`](docs/original-prototype.html). The organized version separates the existing inline CSS and JavaScript into files while keeping the original code content and script order.
