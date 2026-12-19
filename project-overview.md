# LearnLink – Project Overview

## Original concept

LearnLink helps students identify learning gaps and connect those gaps to learning resources and support.

## Student workflow

1. A student enters a name and grade.
2. The student selects Math, Science, or English.
3. The student answers a short quiz.
4. The application calculates an overall score and topic-level scores.
5. Topics below the configured threshold are identified for additional practice.
6. The student can view recommended resources, study notes, and support options.
7. A student can retake a quiz and compare the later result with the earlier result.

## Support workflow

A student can request a mentor or learning materials, provide a description and contact detail, and view the request status. The prototype attempts to match the request against volunteer records stored in the local application state.

## Volunteer workflow

A visitor can submit a name, role, subject, availability, and contact information to join the local volunteer list.

## QR workflow

The home page generates a QR code from the LearnLink URL. A deployed URL can be entered in the home page to update the QR destination.

## Implementation boundary

This is a browser-based prototype. It uses local storage rather than a shared backend. See the README for the current technical limitations.
