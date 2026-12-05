# University Website & Student Result Portal (Frontend Prototype)

This project is a custom frontend web application created on request, inspired by the official web interface of **The People's University of Bangladesh (PUB)**. It combines a university landing page interface with a client-side **Student Result Lookup & Academic Transcript** prototype built using HTML5, CSS3, and Vanilla JavaScript.

## Project Overview & My Contribution
- **Client-Side Result Lookup & Transcript System:** Built an interactive result search flow using structured JavaScript arrays (`programNames`, `departmentMapping`, and `resultsData`) without a backend server or database, supporting both **Final** result summaries and 12-semester **Semester Result** transcripts.
- **Dropdown & Multi-Criteria Matching:** Connected two dropdown menus (**Select Program** and **Select Result Type**) with a **Student ID / Roll No** input field so users can filter matching records and view formatted results or print the sheet.
- **Responsive UI & Styling (`result.css`):** Designed the search card, status badges (`Passed` / `Failed`), transcript tables, watermark background, and mobile/tablet media queries.
- **AI-Assisted Workflow & Personal Customization:** Used AI assistance during development to help structure JavaScript logic and snippets, then customized the data, UI layout, styling, and behavior to fit the project requirements.

## Live Demo
Check out the live prototype here: [https://fahad-al-fahim.github.io/university-result-portal](https://fahad-al-fahim.github.io/university-result-portal)

## How to Test & Available Sample Results
Because this prototype runs completely on the frontend with sample JSON-like objects in `result.js` (all sample records currently use the demo name **NUSRAT FARIHA**), you must select a matching **Program**, **Result Type**, and **Student ID / Roll No** from the list below:

### Dropdown Options
1. **Select Program:** Choose any program from the dropdown list (30 options in `result.html`, mapped across 28 program codes in `result.js`).
2. **Select Result Type:** Choose either **Semester Result** (`semester`) or **Final** (`final`).
3. **Student ID / Roll No:** Enter one of the sample IDs below that matches its corresponding program.

### Valid Test Combinations
| Student ID / Roll No | Program Dropdown Selection | Program Code | Result Types Available | Sample Output Details |
| :--- | :--- | :--- | :--- | :--- |
| `2026001` | BSc in Computer Science and Engineering | `202` | `Semester Result`, `Final` | Final CGPA `4.00` (Passed), Session `2024-25`, 12 semesters |
| `2026101` | MSc in Computer Science and Engineering | `211` | `Semester Result`, `Final` | Final CGPA `3.90` (Passed), Session `2024-25`, 12 semesters |
| `2026201` | BSc in Electronics and Telecommunication Engineering | `203` | `Semester Result`, `Final` | Final CGPA `3.90` (Passed), Session `2024-25`, 12 semesters |
| `2026301` | BSc in Textile Engineering | `207` | `Semester Result`, `Final` | Final CGPA `3.90` (Passed), Session `2024-25`, 12 semesters |
| `2026401` | BSc in Textile Engineering (for Diploma Holders) | `208` | `Semester Result`, `Final` | Final CGPA `3.90` (Passed), Session `2024-25`, 12 semesters |
| `2026501` | BBA | `101` | `Semester Result`, `Final` | Final CGPA `3.90` (Passed), Session `2024-25`, 12 semesters |
| `2026601` | MBA | `110` | `Semester Result`, `Final` | Final CGPA `3.90` (Passed), Session `2024-25`, 12 semesters |

*(Entering an ID or program/type combination outside the table above will trigger a `"Data not found!"` alert*

## Key Features
- **Multi-Field Result Search:** Matches `Student ID / Roll No`, `Program`, and `Result Type` in `resultsData`.
- **Final Result & Semester Transcript Views:** Displays either a summary result card (Name, Programme, ID, Roll, Session, Student Type, CGPA, Status, Publication Date) or a full multi-semester course/credit/grade/GP table.
- **Print & Reset Controls:** Includes **Print Result** (`window.print()`) and **Back to Search** (`window.location.reload()`) actions.
- **Responsive Layout:** Adapts the search form and transcript sheet across desktop, tablet, and mobile screens.

## Technologies Used
- **HTML5**[cite: 3]
- **CSS3** (Flexbox, Media Queries, Print-friendly styling)
- **JavaScript (ES6+)** (Array lookup, template literals, DOM rendering)
## Disclaimer
*This is an educational and portfolio demonstration project created with dummy/sample student records to showcase frontend development, DOM manipulation, and UI styling. All university names, logos, and external references belong to their respective owners*

## Author
Developed by **Fahad Al Fahim** — Explore more of my work at [fahad-al-fahim.github.io](https://fahad-al-fahim.github.io)
