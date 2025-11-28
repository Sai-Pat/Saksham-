# Saksham-
Saksham is a Digital India platform for PM-AJAY, enabling Citizens, Officers, and Admins to manage scheme applications with Aadhaar login, certificate verification, dashboards, field visits, fund management, and real-time tracking. Built with React + Firebase and a patriotic UI.

Saksham – PM-AJAY Unified Beneficiary Platform

Saksham is a Digital India platform built to streamline beneficiary services under the PM-AJAY scheme. It enables citizens, officers, and administrators to interact with government programs in a transparent and efficient way. The system reduces manual verification errors, improves targeting of SC beneficiaries, and provides end-to-end tracking for applications and fund disbursement.

Overview

The platform addresses challenges such as manual data entry, fragmented verification workflows, and limited visibility across departments. Saksham integrates Aadhaar-based authentication, certificate verification, field visit management, administrative controls, and automated notifications within a single system.

It follows a modern, patriotic Indian design with a glassmorphism interface and an accessible, mobile-first layout.

Citizen Portal

Aadhaar + OTP login

Auto-filled profile information

Certificate verification (education, skill, income, caste)

Smart eligibility engine to recommend schemes

Scheme application with document uploads

Real-time application tracking

Multi-language support (English, Hindi, regional)

Responsive and accessible layouts

Officer Portal

Dashboard with pending verifications

Document verification interface with detailed dossier view

Approve or reject actions with remarks

Field visit scheduling with date, time, and location

Upload geo-tagged visit photos

Offline support for enumerators in low-connectivity areas

Admin Portal

Create and manage schemes

Define eligibility criteria and required documents

Approve beneficiary applications

Manage fund release and track transactions

Add and manage skill-development courses

Reporting and analytics for schemes and beneficiaries

Role-based access control with audit logs

Automations

Certificate verification pipeline

Automated application status updates

AI-ready hooks for discrepancy detection

Notification engine for SMS, email, and push updates

Daily analytics aggregation for trends and fraud detection

Offline queue for enumerator uploads

Design Approach

Saksham uses a clean, patriotic theme inspired by the Indian tricolor combined with glassmorphism. The interface uses smooth animations, clear hierarchy, and simple navigation to serve users across varied digital literacy levels.

Technology Stack

Frontend

React with Vite

Tailwind CSS

Framer Motion

Lottie animations

React Router

React Query

i18next

localForage for offline sync

Backend (Firebase)

Firebase Authentication

Cloud Firestore

Firebase Storage

Cloud Functions

Firebase Emulator Suite

Cloud Messaging

Project Structure
saksham/
 ├── public/
 ├── src/
 │   ├── pages/
 │   ├── components/
 │   ├── api/
 │   ├── hooks/
 │   ├── i18n/
 │   ├── styles/
 │   ├── router/
 │   └── App.jsx
 ├── functions/
 ├── mock-data/
 ├── firebase.json
 ├── README-SAKSHAM.md
 └── antigravity-output.json

Security and Privacy

The platform follows Aadhaar data handling guidelines and does not store raw Aadhaar numbers. Firestore security rules enforce strict role-based access. Sensitive actions are logged, and all data transfers are encrypted.

Running Locally
git clone <repository-url>
cd saksham
npm install
npm run dev
firebase emulators:start


Use the emulator suite to test Firestore, Functions, Auth, and Storage locally.

Why Saksham Stands Out

Solves a large-scale public service challenge

Scalable and secure architecture

Designed for real-world rural and urban use cases

Offline-first support for field operations

Strong automation foundation

Clear separation of roles and responsibilities

Built for real adoption by government systems

Contributing

Contributions are welcome. Feel free to open issues or submit pull requests for improvements or new ideas.
