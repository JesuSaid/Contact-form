# Contact form · Frontend Mentor

[Versión en español](./README.md)

A responsive contact form built for the Junior-level [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). The project combines semantic HTML, a reusable CSS design system, and JavaScript validation, with attention to keyboard interaction, control states, and accessible announcements.

Submission is a **browser-only simulation**: there is no backend, no emails are sent, and form data is not persisted.

- [Live site on GitHub Pages](https://jesusaid.github.io/Contact-form/)
- [GitHub repository](https://github.com/JesuSaid/Contact-form)

![Desktop contact form with first and last names and query options arranged in two columns.](./assets/images/screenshot-desktop.png)

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Built with](#built-with)
- [Implementation decisions](#implementation-decisions)
- [What I learned](#what-i-learned)
- [Testing and scope](#testing-and-scope)
- [Running locally](#running-locally)
- [Structure](#structure)
- [Future work](#future-work)
- [References](#references)
- [Author and AI collaboration](#author-and-ai-collaboration)

## Features

- Required first name, last name, email, query type, message, and consent.
- Validation for empty fields and whitespace-only names and messages.
- Separate messages for missing email and invalid email format, using the native validation of `type="email"`.
- Display of all errors in a submission attempt, with updates as controls are corrected after the first attempt.
- Preservation of entered values during errors and after a valid submission.
- Mutually exclusive radio options and an independent consent checkbox with clickable labels.
- Hover, focus, selected, and error states; associated messages through `aria-describedby` and validity state through `aria-invalid`.
- `aria-live="polite"` error regions and a `role="status"` region for successful submission.
- A visual success notification, cleanup of previous submission state, and a deferred announcement for consecutive valid submissions.
- A layout starting at 320 px and a vertically resizable message area.

The interface keeps the original English copy and declares `lang="en"`. These README files document the project in two languages; the application does not include a language switcher.

## Screenshots

Actual screenshots of the local implementation, captured in Chrome 158 at 1× scale. Error and success screenshots were produced through the form's behavior; the example data is fictional.

| View | Resolution | Screenshot |
| --- | --- | --- |
| Desktop | 1440 × 1029 | [Open](./assets/images/screenshot-desktop.png) |
| Tablet | 768 × 1024 | [Open](./assets/images/screenshot-tablet.png) |
| Mobile | 375 × 1138 | [Open](./assets/images/screenshot-mobile-375.png) |
| Narrow mobile | 320 × 1138 | [Open](./assets/images/screenshot-mobile-320.png) |
| Errors and keyboard focus | 1440 × 1029 | [Open](./assets/images/screenshot-errors.png) |
| Successful submission | 1440 × 1029 | [Open](./assets/images/screenshot-success.png) |

### Mobile

<img src="./assets/images/screenshot-mobile-375.png" alt="Single-column contact form at 375 px, with consent wrapping onto two lines and the submit button at the bottom." width="375">

### Errors

![Form displaying all six validation messages, an invalid email format, and visible keyboard focus on First Name.](./assets/images/screenshot-errors.png)

### Success

![Form retaining fictional example values, with query and consent selected and a Message Sent notification above the card.](./assets/images/screenshot-success.png)

## Built with

- **HTML5:** form, labels, `fieldset`, `legend`, native controls, `required`, and autocomplete.
- **CSS:** custom properties, Flexbox, Grid, media queries, logical properties, `calc()`, `:has()`, `:is()`, `:focus-visible`, `:empty`, and native nesting.
- **Vanilla JavaScript:** DOM, `submit` and `input` events, `ValidityState`, `trim()`, `textContent`, `setTimeout()`, and `clearTimeout()`.
- **Local assets:** Karla in weights 400 and 700 with `font-display: swap`, SVG icons, and the supplied favicon.
- **Git and GitHub:** milestone-based version control and static hosting through GitHub Pages.

The application requires no packages, compilation, or build tools. Chrome and Python were used as supporting tools for checks and screenshots; they are not application dependencies.

## Implementation decisions

### Semantics and controls

The radio buttons share a `name` and are grouped with `fieldset` and `legend`. Consent uses an independent checkbox. Native Tab, arrow-key, and Space behavior is preserved, and the labels make the full option cards clickable.

Asterisks are decorative for screen readers through `aria-hidden="true"`; the `required` attributes retain the required-field semantics. Visible focus is distinct from selection and from the red borders of invalid text fields.

### Design system and responsive layout

Reusable colors, typography, spacing, and radii are centralized in `:root`. Classes follow a BEM organization, and logical properties are preferred. Dimensions mainly use `rem`, with unitless line heights and layout units where appropriate.

The mobile-first base uses a single column, page gutters, and a card that can grow. From `40rem`, Grid places names and query options in two columns, with a maximum card width of `46rem`. The initial message height changes from `15rem` to `10rem` and, from `64rem`, to `6.5625rem`. Vertical resizing remains available.

On desktop viewports at least `64rem` wide and `60rem` tall, the success notification sits `1.5rem` below the top edge without moving the card. In other windows, it stays in normal flow to allow scrolling without overlaying the form fields.

### Validation and correction

`novalidate` allows custom messages while preserving `required` and using `validity.valueMissing` and `validity.typeMismatch`. Names and the message are also checked through `trim()`, without changing the entered values.

The `submit` handler prevents navigation, executes all six validations, and confirms success only when every result is `true`. After the first attempt, `input` events rerun the checks. Correcting values removes errors but does not submit the form.

Checking functions and presentation functions are separate. Error messages use `textContent` and are compared before reassignment, avoiding identical text updates on every keystroke.

### Announcements and success

Error paragraphs exist empty from page load, with `aria-live="polite"` and `aria-atomic="true"`. They receive text when errors occur and are cleared when corrected. `.contact__error:empty` removes them from normal flow while empty, without using `hidden` for these regions.

Confirmation uses a separate `role="status"` region with a `visually-hidden` class. Each new submission cancels any pending announcement, clears the region, and hides the previous notification. If valid, the visual notification appears and its announcement is written with `setTimeout(..., 0)`, separating clearing and updating into different tasks.

The timer does not dismiss the notification. Values remain in the form, the notification stays until the next submission attempt, and focus is not moved automatically.

## What I learned

- Building structure and native behavior first makes styling and validation easier to add later.
- Separating design tokens from one-off measurements supports reuse without creating a variable for every value.
- Cascade order matters: `:empty` must override the margins of query and consent errors, and error borders must coexist with a distinguishable focus indicator.
- `required` alone does not reject whitespace-only text; `trim()` detects it without erasing the user's input.
- Associating an error with `aria-describedby` and announcing a change through a live region serve different purposes.
- Reading an attribute with `getAttribute()` is different from changing it with `setAttribute()`.
- Responsive checks need to cover breakpoint boundaries, available height, errors, and zoom.
- Milestones and descriptive English commits help review related changes: structure, foundations, mobile styling, responsive layout, validation, and accessibility.
- Original requirements and optional enhancements should be identified separately from the start.

## Testing and scope

Automated checks were performed during development in Chrome on Windows using a local server and temporary browser profiles. The documentation screenshots were captured with Chrome `158.0.8127.109`.

| Area | Recorded checks |
| --- | --- |
| Responsive layout | 320, 375, 768, and 1440 px; 639/640 and 1023/1024 px boundaries; short windows and the notification's 959/960 px height boundary. |
| Reflow and zoom | Actual 200% and 400% browser zoom during development; no horizontal overflow and Submit reachable by scrolling in the checked cases. |
| Validation | Entirely empty form, invalid email format, whitespace, query, consent, correction, and value preservation. |
| Keyboard | Tab order, radio selection with arrow keys, consent toggled with Space, visible focus, and selection from the option card. |
| Repeated attempts | Valid → valid → invalid; rapid submissions and cancellation of pending confirmation. |
| Presentation | Initially empty regions, 8 px error spacing, and no repeated identical error text writes in the checked cases. |
| Resources | Fonts, SVGs, and favicon loading; no HTTP errors or JavaScript exceptions in the recorded sessions. |
| Accessibility tree | Success region exposed with `status` properties and retained despite being visually hidden. |

The author marked manual screen reader announcement checks and the final review as completed. The screen reader, browser, and versions used for those manual checks were not recorded. Automated DOM and accessibility-tree checks do not replace an auditory test.

Screenshots represent the local version. Checking that GitHub Pages publishes this same version remains pending after the next push and deployment verification.

## Running locally

Clone the repository and open `index.html` in a modern browser. Alternatively, serve the directory over HTTP with Python 3:

```sh
git clone https://github.com/JesuSaid/Contact-form.git
cd Contact-form
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). No dependency installation is needed. The custom validation flow requires JavaScript; email format validation does not verify that an address exists or can receive messages.

## Structure

```text
Contact-form/
├── assets/
│   ├── fonts/static/       # Karla Regular and Bold
│   └── images/             # Icons, favicon, and actual screenshots
├── index.html              # Structure and accessible regions
├── fonts.css               # Local fonts
├── styles.css              # Tokens, components, states, and responsive layout
├── script.js               # Validation, correction, and simulated success
├── style-guide.md          # Original visual guide
├── README.md               # Spanish documentation
└── README-en.md            # English documentation
```

## Future work

These enhancements are optional and are outside the current implementation:

- Add an error summary with a count of affected fields.
- Evaluate moving focus automatically to the first invalid control, coordinating it with announcements to avoid repetition.
- Explore regular expressions for the format of Spanish first and last names, accounting for accented vowels, `ñ`, `ü`, spaces, hyphens, and apostrophes. A regular expression validates a format; it cannot establish whether a name is real or spelled correctly.

## References

- [Original Frontend Mentor challenge](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj) and [included style guide](./style-guide.md).
- [Penpot references](https://design.penpot.app/?screen=workspace&team-id=2f1be954-9d1b-812a-8008-e7176a4d30b3&file-id=7d5e2cb5-c062-80eb-8009-0bedd6468514&page-id=7d5e2cb5-c062-80eb-8009-0bedd6468515) and [visual guide](https://design.penpot.app/?screen=workspace&team-id=2f1be954-9d1b-812a-8008-e7176a4d30b3&file-id=7d5e2cb5-c062-80eb-8009-0bedd6468514&page-id=755543aa-1422-80fe-8009-0beff8b3926a).
- [MDN: HTML constraint validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation).
- [MDN: ARIA live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions).
- [MDN: `status` role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role).

## Author and AI collaboration

Developed by [JesuSaid](https://github.com/JesuSaid). The original design and assets come from the Frontend Mentor challenge.

ChatGPT/Codex supported milestone planning, concept explanations, code review, debugging, checks, screenshots, and documentation. The implementation was developed as a guided learning exercise, with emphasis on understanding each change and distinguishing required functionality from additional proposals.
