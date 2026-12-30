# Registration & Login Web Application

A responsive, front-end registration and login demo built with **HTML, CSS and vanilla JavaScript**. It stores demo account records in the browser's Local Storage and displays a personal details dashboard after login.

## Features

- Registration form with full name, age, phone, email, address, pincode and password.
- Client-side validation for required fields, email, 10-digit phone number and 6-digit pincode.
- Duplicate email and phone checks.
- Login using email address or phone number.
- Personal information dashboard and logout.
- Responsive layout for desktop, tablet and mobile.
- No framework or server setup required.

## Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern browser. You can also use the VS Code Live Server extension.

## How it works

- Registration records are stored under the Local Storage key `accountPortalUsers`.
- The signed-in user's email is stored under `accountPortalCurrentUser`.
- The dashboard reads the saved profile and displays the user's information.

## Important security note

This is an educational front-end demonstration, not a production authentication system. Local Storage is accessible to browser scripts and users, and this demo stores passwords in plain text. Do not use real passwords or personal information. A real application should use a secure backend, password hashing, HTTPS, server-side validation and appropriate session management.

## Technologies

HTML5 · CSS3 · JavaScript · Browser Local Storage

## Author

Portfolio project by Heena.
