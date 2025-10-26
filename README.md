Animals Gallery
===============

A small static animal photo gallery ready for Vercel deployment.

Files:
- index.html — gallery markup
- style.css  — styles
- script.js  — small behaviour (open image in new tab)
- vercel.json — Vercel static config

How to test locally:
1) Open index.html in your browser, or serve with a static server:

```powershell
cd "c:\\Users\\ADMIN\\Desktop\\New folder (3)\\animals-vercel"
python -m http.server 8000
# then open http://localhost:8000
```

Deploy to Vercel:
1) Install Vercel CLI (optional):
```powershell
npm i -g vercel
```
2) Deploy:
```powershell
cd "c:\\Users\\ADMIN\\Desktop\\New folder (3)\\animals-vercel"
vercel --prod
```

Notes:
- Images are currently hotlinked from Unsplash (free to use). If you prefer local images included in the repo, tell me and I'll add them.
- After deployment, share the Vercel URL and I can verify the site and fix any 404 or routing issues.
