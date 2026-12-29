# Educational Anik Konar Institution— Student Registration & Management App (React)

A responsive Student Registration and Management application built with **React.js** and **Vite** by **Anik Konar**. Designed with modular components, clean props/state management, inline form validation, live search and filtering, and persistent `localStorage` storage.

## Features

- **Student Registration Form** with inline validation:
  - Required field checks (Full Name, Roll Number, Email, Phone, Department, Year)
  - Unique Roll Number enforcement (prevents duplicate IDs)
  - Valid email format and 10-digit mobile number checks
  - Optional CGPA validation (`0.0` to `10.0`)
- **Full CRUD Operations**:
  - **Create**: Register new students immediately
  - **Read**: View all records in either **Table View** or **Card View**, plus a **Student Detail Modal**
  - **Update**: Click **Edit** on any student to load their data into the form and save changes
  - **Delete**: Remove student records safely with a confirmation modal
- **Search, Filter & Sort**:
  - Live search across name, roll number, email, and department
  - Filter by Department and Year of Study
  - Sort by Newest First, Name (A–Z), Roll Number, or Highest CGPA
- **Live Summary Stats**: Tracks total students, active count, departments represented, and average CGPA.
- **Persistent Storage**: Automatically saves changes to browser `localStorage` (with a **Reset Demo** button to restore sample data).
- **Responsive UI**: Works smoothly across desktop, tablet, and mobile screens.
Passcode of Admin: "eaki27"

## Tech Stack

- React 18 (Functional Components, `useState`, `useEffect`, `useMemo`)
- Vite 5
- Modern CSS3 (CSS Grid, Flexbox, CSS Custom Properties)

## Project Structure

```text
student-registration-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── sampleStudents.js
    ├── utils/
    │   └── validation.js
    └── components/
        ├── Header.jsx
        ├── StatsCards.jsx
        ├── StudentForm.jsx
        ├── FilterBar.jsx
        ├── StudentList.jsx
        ├── StudentCard.jsx
        ├── StudentDetailModal.jsx
        ├── ConfirmModal.jsx
        └── Toast.jsx
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## Uploading to GitHub

From inside the project folder:

```bash
git init
git add .
git commit -m "Commit: Educational Anik Konar Institution Student Registration & Management App"
git branch -M main
git remote add origin https://github.com/Student-Registration-Management-App-E.A.K.I-
git push -u origin main
```

## Author

**Anik Konar**

## License

MIT — Copyright (c) 2026 Anik Konar
