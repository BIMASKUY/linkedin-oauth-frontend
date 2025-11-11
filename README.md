# LinkedIn OAuth Frontend

A simple React application for LinkedIn OAuth Authorization Code Flow (3-legged OAuth).

## Features

- Clean and minimal UI
- Click button to connect LinkedIn account
- Displays authorization code after successful authentication
- Copy code to clipboard functionality
- Error handling

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory and add your LinkedIn app credentials:
```
REACT_APP_LINKEDIN_CLIENT_ID=your_linkedin_client_id_here
REACT_APP_REDIRECT_URI=http://localhost:3000/callback
```

3. Configure your LinkedIn app:
   - Go to [LinkedIn Developers](https://www.linkedin.com/developers/)
   - Create a new app or use an existing one
   - Add `http://localhost:3000/callback` to the authorized redirect URLs
   - Copy your Client ID to the `.env` file

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## How It Works

1. User clicks "Connect LinkedIn Account" button
2. User is redirected to LinkedIn's authorization page
3. User grants permission
4. LinkedIn redirects back to the app with an authorization code
5. The code is displayed and can be copied
6. Send this code to your backend to exchange for an access token

## Environment Variables

- `REACT_APP_LINKEDIN_CLIENT_ID`: Your LinkedIn app's Client ID
- `REACT_APP_REDIRECT_URI`: The callback URL (must match LinkedIn app settings)

## Notes

- This frontend only handles the authorization code flow
- The code-to-token exchange should be handled by your backend
- The authorization code expires quickly (typically within 10 minutes)
{
  "name": "linkedin-oauth-fe",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}

