# How to Set Up Firebase for Your Agenda

Follow these steps to create a free Firebase database for your website.

## 1. Create a Firebase Project
1. Go to [firebase.google.com](https://firebase.google.com/) and log in with your Google account.
2. Click **"Go to Console"** (top right).
3. Click **"+ Add project"**.
4. Enter a name (e.g., `visit-banjarmasin`) and toggle off Google Analytics (optional).
5. Click **"Create Project"**.

## 2. Create the Database (Firestore)
1. In your project dashboard, clicking on **"Build"** > **"Firestore Database"** in the left sidebar.
2. Click **"Create Database"**.
3. Choose a location (e.g., `singapore` or `jakarta` if available, or just leave default).
4. **IMPORTANT**: When asked about security rules, choose **"Start in Test Mode"**.
   *   *Note: Test mode allows anyone to read/write for 30 days. For production later, we can secure this.*
5. Click **"Create"**.

## 3. Get Your Configuration Code
1. Click the **Project settings** (gear icon ⚙️ next to "Project Overview").
2. Scroll down to the **"Your apps"** section.
3. Click the **Web** icon (`</>`).
4. Register the app (nickname: `Web App`). You don't need "Firebase Hosting" yet.
5. You will see a code block with `firebaseConfig`. **Copy the values inside `firebaseConfig`**.

## 4. Update Your Code
Open the file `assets/js/firebase-config.js` (I will create this for you) and paste your config values there.

```javascript
// Example of what you will paste:
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "project-id.firebaseapp.com",
  projectId: "project-id",
  storageBucket: "project-id.firebasestorage.app",
  messagingSenderId: "...",
  appId: "..."
};
```
