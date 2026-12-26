# Jeel Bhalu portfolio

React 18, React Router, built with react-scripts.

    npm install
    npm start        # local development at http://localhost:3000
    npm run build    # react-scripts build, then prerender for SEO

## Deploy on Vercel
Framework preset: Create React App. Leave the build command on its default so `npm run build`
runs both steps. Output directory: build.

## Edit content
- Text: src/data/
- Page titles and descriptions: src/data/seo.js
- Domain: SITE in src/data/profile.js, plus public/sitemap.xml and public/robots.txt
- Resume: replace public/Jeel-Bhalu-Resume.pdf
