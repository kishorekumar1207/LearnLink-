# Feature Inventory

This inventory records features present in the supplied prototype.

| Area | Existing behaviour |
|---|---|
| Home | Project introduction, navigation cards, QR code, URL configuration |
| Student setup | Name and grade entry; progress is described as staying on the device |
| Quiz | Math, Science, and English multiple-choice quizzes |
| Quiz results | Overall score, correct-answer count, topic-level breakdown |
| Topic analysis | Weak topics are identified using the existing threshold |
| Recommendations | Subject learning links to Khan Academy |
| Support | Mentor/material request form, priority calculation, local volunteer matching |
| Request tracking | Request status display and manual resolve action |
| Study materials | Topic notes displayed and downloaded as text files |
| Impact | Before/after score comparison and feedback form |
| Volunteer | Mentor/donor registration and volunteer listing |
| QR | QR generation, copy-link action, configurable site URL |
| Browser guidance | In-app browser notice and browser-opening guidance |
| Persistence | Browser local storage under the existing `ll` key |

## Preservation notes

- Quiz questions, options, correct-answer indexes, topic names, notes, sample volunteers, thresholds, and existing UI text remain in the source.
- The original implementation is included at `original-prototype.html`.
- This document does not imply server-side accounts, remote synchronization, or a production administration backend.
