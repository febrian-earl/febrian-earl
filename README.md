# Febrian Earl Ruga — Portfolio

This is a static HTML, CSS, and JavaScript website. It has no build step or npm dependencies. The work gallery is in `videos.html` and is loaded by `script.js`, so keep that file, `index.html`, `styles.css`, `script.js`, `media/`, and `videos/` together when deploying.

The live production site is [https://febportfolio.vercel.app](https://febportfolio.vercel.app). It was deployed directly from this folder with the Vercel CLI. A GitHub remote is not configured yet; connect a GitHub repository in Vercel if you want automatic deployments after pushes.

## 1. Preview the site locally

Open Terminal and run:

```sh
cd /Users/febrianearlruga/feb_portfolio
python3 -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000) in your browser. The gallery needs an HTTP server; opening `index.html` directly as a file will not load `videos.html`. Press **Control+C** in Terminal to stop the local server.

## 2. Create and commit the Git repository

From the project folder, initialize Git and make the first commit:

```sh
cd /Users/febrianearlruga/feb_portfolio
git init
git config user.name "Febrian Earl Ruga"
git config user.email "YOUR_GITHUB_EMAIL"
git add index.html videos.html styles.css script.js README.md media videos
git status
git commit -m "Add portfolio website"
git branch -M main
```

Replace `YOUR_GITHUB_EMAIL` with the email associated with your GitHub account. If your Git name and email are already configured, you can skip the two `git config` commands.

## 3. Push the commit to GitHub

1. On GitHub, create a **new empty repository** (do not initialize it with a README, license, or `.gitignore`).
2. Copy its HTTPS repository URL. Replace `YOUR_GITHUB_USERNAME` below with your GitHub username:

```sh
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/febrian-portfolio.git
git push -u origin main
```

If GitHub asks you to authenticate, complete its browser sign-in flow. GitHub does not accept your account password as a Git password.

## 4. Import the repository into Vercel

1. Sign in at [vercel.com](https://vercel.com) and choose **Add New → Project**.
2. Connect GitHub if prompted, find `febrian-portfolio`, and choose **Import**.
3. Use these settings:
   - **Framework Preset:** Other
   - **Root Directory:** `./`
   - **Build Command:** leave blank
   - **Output Directory:** `.`
   - **Install Command:** leave blank
4. Choose **Deploy**. Vercel will provide a public URL when the deployment finishes.

No `package.json`, build command, or `vercel.json` is needed. Vercel will redeploy the site automatically after each push to `main`.

## 5. Publish future changes

After editing the site, run:

```sh
cd /Users/febrianearlruga/feb_portfolio
git add index.html videos.html styles.css script.js README.md media videos
git status
git commit -m "Update portfolio"
git push
```

Check `git status` before committing to review what will be included. The video files are part of the site and must be pushed along with the HTML.

## Optional: deploy with the Vercel CLI

If Node.js is installed, you can deploy from the project folder without importing GitHub:

```sh
cd /Users/febrianearlruga/feb_portfolio
npx vercel login
npx vercel
```

Follow the prompts to select your account and project. To publish a production deployment, run:

```sh
npx vercel --prod
```

## Video file note

GitHub blocks individual files larger than 100 MB. The current largest video is about 85 MB, so it is below that limit, though GitHub may warn about files over 50 MB. If you add a video larger than 100 MB, compress it or host it on a video service and link/embed it instead.
