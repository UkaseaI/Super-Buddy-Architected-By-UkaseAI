# UkaseAI Super Buddy App

This is the UkaseAI Super Buddy application, a web-based AI assistant powered by Google's Gemini.

## Deployment Instructions

### Prerequisites
1. Install Node.js and npm
2. Install Firebase CLI: `npm install -g firebase-tools`

### Local Development
1. Clone this repository
2. Run `firebase serve` to test locally
3. Open `http://localhost:5000` in your browser

### Deploy to Firebase Hosting
1. Login to Firebase: `firebase login`
2. Initialize the project: `firebase init hosting`
3. Deploy: `firebase deploy`

### Custom Domain Setup
1. Deploy to Firebase Hosting first
2. In Firebase Console, go to Hosting > Custom domains
3. Add your domain from Hostinger
4. Follow the DNS configuration instructions

## Project Structure
- `public/` - Static files served by Firebase Hosting
- `firebase.json` - Firebase configuration
- `.firebaserc` - Firebase project settings

## Features
- AI-powered chat interface
- Voice recognition
- File upload capabilities
- Responsive design
- Firebase backend integration 