# Test Cases (fill the Actual/Result columns while testing)
| # | Test | Expected |
|---|------|----------|
| 1 | Open Home | Hero and 3 steps visible |
| 2 | Open Doctors | 6 doctor cards load |
| 3 | Filter Cardiology | Only Dr. Ayesha Khan shown |
| 4 | Search "bil" | Only Dr. Bilal Ahmed shown |
| 5 | Search "zzz" | "No doctors match" message |
| 6 | Open doctor profile | Details and slots shown |
| 7 | Book button on card | Form opens with doctor preselected |
| 8 | Submit empty form | Error message under every field |
| 9 | Invalid email | Email error shown |
| 10 | Invalid phone | Phone error shown |
| 11 | Past date | "Date cannot be in the past" |
| 12 | Valid booking | Redirect to My Appointments, item listed |
| 13 | Book same slot again | Slot shown as "(booked)" and disabled |
| 14 | Cancel appointment | Item removed |
| 15 | Refresh page | Appointments persist (localStorage) |
| 16 | Unknown URL | 404 page |
| 17 | Rename doctors.json (temporarily) | Error message, no crash |
| 18 | Mobile width (375px) | Navbar collapses, cards stack |
Also test: 3 screen sizes, 2 browsers, Lighthouse before/after.
