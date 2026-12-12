# ClinicCare - Clinic Appointment Booking Website
Web Engineering Lab (SEE6503), Lahore Garrison University. Topic 5.
**Group No. 5**

## Run locally
```
npm install
npm run dev
```
Build: `npm run build` (output in `dist/`).

## Deploy
Netlify/Vercel: build command `npm run build`, publish dir `dist`. (HashRouter + relative base, so GitHub Pages also works.)

- Git repository: <https://github.com/NamraMalik-21/Patient-Appointment-System-.git>
- Live link: <https://patient-appointment-system-p6fs.netlify.app>
- Login: not required (no accounts; dummy data only)

## Features / requirements map
- 7 routes + 404 (React Router), shared Navbar and Footer
- 12 reusable components, lists with keys
- useState, Context API (appointments, saved in localStorage), useEffect, custom hook `useFetch`, useRef
- fetch + async/await from `public/data/doctors.json` with loading/error states
- Controlled form with validation, double-booking prevention
- Semantic HTML, labels, skip link, aria attributes

## Team
| Member | Roll no | Role | Tasks |
|---|---|---|---|
| Namra Malik (Leader) | 132 | Project lead, routing, global state, deployment | Vite project setup, Git repository, `App.jsx` routes and 404 page, `AppointmentContext` (Context API and localStorage), deployment, GCR submission |
| Alishba Noor | 188 | UI/UX design and accessibility | Wireframes, dark neon theme and animations (`styles.css`), Home page, Navbar, Footer, responsive layout, accessibility (labels, skip link, aria) |
| Muhammad Hasnat | 123 | Components and data loading | `doctors.json`, `useFetch` custom hook, `DoctorCard`, `SpecialtyFilter`, `SearchBox`, `DoctorAvatar`, Doctors and Doctor Detail pages, loading and error states |
| Khansa Fayyaz | 134 | Booking form, testing and documentation | `AppointmentForm` with validation and double-booking prevention, Book and My Appointments pages, `AppointmentItem`, 18 test cases, Lighthouse checks, project report, demo video |