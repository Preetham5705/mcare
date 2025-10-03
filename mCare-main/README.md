# mCare – Smart Medical Assistant 💊

mCare is a web-based healthcare application built using **React, Bootstrap, Firebase (Auth + Firestore)**.  
It provides features like:
- 🔍 Symptom Detector
- 🏥 Hospital Finder (coming soon)
- 📚 Health Library (coming soon)
- 👤 User Authentication (Register/Login with Firestore storage)

---

## 🚀 Tech Stack
- **Frontend:** React.js, Bootstrap, React Router
- **Backend:** Firebase (Auth, Firestore Database)
- **Database:** Firebase Firestore
- **Auth:** Firebase Authentication (Email/Password)

---

## ⚙️ Setup Instructions (For All Teammates)

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/mCare.git
cd mCare/frontend

2. Install Dependencies
npm install

3. Configure Firebase

Go to Firebase Console
 and open the mCare project.

The project owner must add your Google email as a collaborator (Editor role).


👉 The project owner will share these values.
👉 Do NOT commit .env.local (it should already be in .gitignore).

4. Run the App
npm start


This will start the app on http://localhost:3000

👤 Authentication Flow

Register

User enters: First Name, Last Name, Blood Type, Phone Number, Gender, Email, Password

Firebase Auth creates the account (email/password)

Firestore stores extra details under users/{uid}

Login

User enters: Email + Password

Firebase Auth verifies credentials

Firestore fetches user profile details




📂 Firestore Database Structure
users (collection)
  {uid} (document)
    firstName: "Sayan"
    lastName: "Roy"
    bloodType: "O+"
    phone: "9876543210"
    gender: "Male"
    email: "sayan@gmail.com"
    createdAt: <timestamp>

symptoms (collection)
  Fever (document)
    related: ["Cough", "Chills", "Sweating"]

diseases (collection)
  Flu (document)
    related: ["Fever", "Cough"]
    severity: 60
    remedies: "Rest, hydrate, paracetamol"

user_history (collection)
  {auto-id} (document)
    userId: "uid123"
    selectedSymptoms: ["Fever","Cough"]
    predictedDisease: "Flu"
    severity: 60
    timestamp: <server timestamp>

👨‍💻 Contribution Workflow

Create a new branch for your feature:

git checkout -b feature/<your-feature-name>


After making changes:

git add .
git commit -m "Added <feature>"
git push origin feature/<your-feature-name>


Create a Pull Request on GitHub for review before merging into main.

✅ Quick Start (for experienced users)
git clone https://github.com/<your-username>/mCare.git
cd mCare/frontend
npm install
# create .env.local with Firebase config
npm start






📌 Future Features

🚑 Emergency Helpline integration

🤖 AI-powered disease prediction

📅 Appointment booking system

🏥 Hospital finder with maps

📜 License

This project is for educational purposes only (College Project).


---

✅ With this, any teammate can just:  
1. Clone repo  
2. Install deps  
3. Add `.env.local`  
4. Run `npm start`  
