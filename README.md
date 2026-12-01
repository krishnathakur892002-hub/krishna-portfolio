# Personal Portfolio Website

A responsive portfolio built with HTML, CSS, JavaScript and Bootstrap 5.
No build step, no installs: it is a plain static site.

```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── images/          (placeholder images - replace with yours)
├── assets/          (put your CV PDF here)
└── README.md
```
**Live Demo:** https://krishna-portfolio-rouge-zeta.vercel.app/
## 1. Make it yours

1. Open `index.html` in VS Code and search for `Your Name`, `[` (square brackets) and `example.com`. Replace every placeholder with your real information.
2. Replace `images/profile-placeholder.svg` with your photo (update the `src` in the hero section).
3. Replace the 3 project cards: add real screenshots, descriptions and live demo links. Delete cards you don't need.
4. Add your CV as `assets/Your-Name-CV.pdf` (or change the file name in the Download CV button).
5. Update the social media links (they appear in Contact and in the footer).
6. Colours are in `:root` at the top of `css/style.css`.

Preview locally: double-click `index.html`, or use the "Live Server" extension in VS Code.

## 2. Make the contact form work

The site is static, so it needs a free form service. Formspree is the simplest:

1. Create a free account at https://formspree.io and click **New form**.
2. Copy your form ID (the part after `/f/` in the endpoint URL).
3. In `index.html`, change `https://formspree.io/f/YOUR_FORM_ID` to your real endpoint.
4. Send a test message, then confirm the email in your inbox.

## 3. Upload to GitHub

**Install Git and create an account**
1. Install Git from https://git-scm.com/downloads.
2. Sign up at https://github.com.

**Create an empty repository**
1. On GitHub click **+** (top right) > **New repository**.
2. Name it `portfolio` (or `yourname-portfolio`), keep it **Public**.
3. Do **not** tick "Add a README" (you already have one). Click **Create repository**.

**Push your code** (run inside the project folder)
```bash
git init
git add .
git commit -m "Initial commit: portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```
Refresh the GitHub page and your files will appear.
If Git asks you to log in, use your GitHub username and a Personal Access Token
(GitHub > Settings > Developer settings > Personal access tokens) as the password,
or sign in through the browser window if one opens.

**No command line?** Open the repository on GitHub, click **Add file > Upload files**, drag in everything inside the project folder (keep the folder structure), and click **Commit changes**.

**Updating later**
```bash
git add .
git commit -m "Describe your change"
git push
```

## 4. Deploy (choose one)

### Option A: Vercel
1. Go to https://vercel.com and sign up with **Continue with GitHub**.
2. Click **Add New... > Project** and import your `portfolio` repository.
3. Leave all settings as they are (Framework Preset: **Other**, no build command, no output directory).
4. Click **Deploy**. After about a minute you get a public URL like `https://portfolio-yourname.vercel.app`.

### Option B: Netlify
1. Go to https://app.netlify.com and sign up with **GitHub**.
2. Click **Add new site > Import an existing project > GitHub** and pick your repository.
3. Leave the build command empty and set the publish directory to `.` (or leave it blank).
4. Click **Deploy**. You get a public URL like `https://random-name.netlify.app`.
   Change it under **Site configuration > Change site name**.

Both services redeploy automatically every time you `git push`.

## 5. Optional: custom domain
Buy a domain, then add it in Vercel (**Settings > Domains**) or Netlify (**Domain management**) and follow the DNS instructions shown there. HTTPS is enabled automatically.

## Final checklist
- [ ] All placeholders replaced
- [ ] CV file added and the button downloads it
- [ ] Contact form tested
- [ ] Live demo links work
- [ ] Site opened on your phone using the public URL
