# Plumbing Pros Time Card App

## Deploy to Netlify

### Option A — Drag & Drop (Easiest)
1. Run `npm install` then `npm run build` on your computer
2. Drag the `dist/` folder into Netlify's deploy dropzone at app.netlify.com

### Option B — GitHub + Netlify (Best for ongoing updates)
1. Push this folder to a GitHub repository
2. Go to app.netlify.com → "Add new site" → "Import from Git"
3. Select your repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click Deploy!

## Making Changes Later
- Edit `src/App.jsx` for any app changes
- Employee names, job types, and admin PIN are all at the top of that file
- After changes, Netlify auto-redeploys if connected to GitHub

## Admin PIN
Default PIN: **1234**
To change: edit `const ADMIN_PIN = "1234";` in `src/App.jsx`
