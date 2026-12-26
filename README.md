# My n8n Automation Portfolio

A fast, animated portfolio website built with [Astro](https://astro.build). It is hosted free on GitHub Pages.
**You never edit code to add a project.** You copy a template, fill it in, add images and push to GitHub. The site rebuilds itself.

## What's where

```
my-automation-portfolio/
├── projects/                  ← ONE .md file per project (this is where you add projects)
├── project-template.md        ← copy this for every new project
├── public/
│   ├── images/
│   │   ├── og.png             ← picture shown when your link is shared
│   │   └── projects/<slug>/   ← cover.webp (thumbnail) for each project
│   ├── videos/<slug>/         ← demo.mp4 for each project
│   └── downloads/workflows/   ← optional sanitized n8n .json files
├── src/data.ts                ← your name, email, services, skills, about text
├── .github/workflows/deploy.yml  ← automatic publishing (don't touch)
└── scripts/validate-projects.mjs ← checks your projects before every build
```

## First-time setup (once)

1. Install [Node.js](https://nodejs.org) (version 20 or newer, the "LTS" download) and [Git](https://git-scm.com).
2. Create a new **public** repository on GitHub (e.g. `my-portfolio`). Upload everything in this folder to it (or use `git push`).
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open `src/data.ts` and replace the PLACEHOLDER values (name, brand, email, social links, about text). Edit it right on GitHub with the pencil icon if you like.
5. Push. Your site appears at `https://YOUR-USERNAME.github.io/my-portfolio/` after the Action finishes.

Run it on your computer: `npm install` once, then `npm run dev` and open http://localhost:4321.

## Add a new project (the 8 steps)

**Step 1: Create two folders** named after your project (lowercase, hyphens, no spaces), for example:
`public/images/projects/my-new-project/` and `public/videos/my-new-project/`

**Step 2: Add the files.**
- Thumbnail (16:9, about 1280x720): save as `public/images/projects/my-new-project/cover.webp` (PNG or JPG also work). Shrink big images first at squoosh.app.
- Demonstration video: save as `public/videos/my-new-project/demo.mp4`. Keep it under about 50 MB (GitHub refuses files over 100 MB). MP4 (H.264) plays on every phone and browser.

**Step 3: Add the content.** Copy `project-template.md` into the `projects/` folder and rename it `my-new-project.md`. Fill in the top section (every field is explained inside), then write the text that appears next to the video: "Why it matters", "How it works", "How it helps the business". Only write things that are true. Edit it in VS Code or Notepad, not through a chat window or Word.
- `slug` must be unique (lowercase letters, numbers, hyphens). It becomes the address `/projects/my-new-project/`.
- Paths start with `/` and **leave out** the word `public`: `thumbnail: "/images/projects/my-new-project/cover.webp"` and `video: "/videos/my-new-project/demo.mp4"`.

**Step 4: (Optional) workflow download.** Export the workflow from n8n and **delete every credential, API key, token, password, private URL and customer detail** before saving it in `public/downloads/workflows/`. Then set `workflowFile: "/downloads/workflows/my-new-project.json"`.

**Step 5: Preview.** Double-click `preview.bat` (or run `npm run dev`) and open http://localhost:4321/projects/. Check the card, the thumbnail, that the video plays, and your text. A mistake is reported with the file name.

**Step 6: Publish.** Double-click `publish.bat` (or upload the new files to GitHub and commit).

**Step 7: Automatic deployment.** On GitHub open the **Actions** tab. A green check (1-2 minutes) means it is live. A red ✗ means a project file has a mistake. Click it to read which file.

**Step 8: Verify.** Open `https://YOUR-USERNAME.github.io/REPO-NAME/projects/my-new-project/` and check the video, text and links.

## What happens automatically for each project
Card in the gallery, case-study page, thumbnail, tags, unique title and description, canonical URL, breadcrumbs, structured data, a sitemap entry and a home-page spot if `featured: true`. The site is plain static files, so no server or database is needed.

## I changed a project file but the website didn't change

The website is made of plain static files that are **built** from your project files. Saving a file on your computer changes only that file. The page you see updates after one of these two things:

**To see changes on your own computer (instantly):** double-click **`preview.bat`**. A window opens and your site appears at http://localhost:4321/. Every time you save a file in `projects/`, the page refreshes by itself. (Or run `npm run dev` in a terminal.) If a project has a mistake, the message names the file.

**To update the live website:** double-click **`publish.bat`**. It checks your files, saves them, and sends them to GitHub. Then open the **Actions** tab on GitHub and wait for a green check (1-2 minutes) and refresh your live site with Ctrl+F5. Without GitHub: on github.com open your repository, go into `projects/`, click your file, press the pencil icon, edit, and choose **Commit changes**. The same automatic update runs.

Common reasons nothing changes:
1. You are looking at the **live** site but haven't published yet (use `publish.bat`).
2. The Actions run has a red ✗. Click it and read the message. A project file has a mistake, and the old site stays online.
3. The browser is showing an old copy. Press **Ctrl+F5**.
4. You edited the **top** section for the card (title, description, tools) or a `## section` below it for the case study. Both update. Card text comes only from the top section.
5. Slug: if you rename a project's `slug`, its web address changes too.

## Policy, deliverables and the Google Form

- **Working policy and slogan** (shown in the Contact section): edit `policy` and `slogan` in `src/data.ts`.
- **Project Deliverables** (shown on every case study): edit the `deliverables` list in `src/data.ts`. Only list what you will really hand over.
- **Your Google Form** is a project *inquiry* form, not a contract. The agreement is discussed and confirmed separately. Recommended questions:
  1. Full Name (required) · 2. Email Address (required) · 3. Business / Company Name (optional)
  4. What Do You Need? (required): n8n Workflow Automation, Lead Management Automation, Customer Support Automation, Appointment / Booking Automation, Google Sheets & Data Automation, Email & Notification Automation, Workflow Fixing / Improvement, Other / Not Sure
  5. Brief Project Description (required)
  6. Project Budget (optional): Under $50, $50-$100, $100-$250, $250-$500, $500+, Not decided yet
  7. Expected Start Time (optional): As soon as possible, Within one week, Within one month, Flexible
  8. Preferred Contact Method (optional): Email, WhatsApp, Telegram · 9. Additional Information (optional)
  You edit these questions in Google Forms itself. This website only links to the form.

## Edit services, skills and about text
Open `src/data.ts`. Services: change text or set `enabled: false`. Skills: move items between the three groups (Currently Working With, Currently Learning, Future Learning Goals) in `skillGroups`. Tool logos: edit the `tools` list and delete any app you haven't used. The "How I work" steps are in `steps`.

## Contact: Google Form and email
There is no custom contact form. All "Contact Me", "Let's Work Together" and "Submit Your Project Inquiry" buttons open your **Google Form**.
1. Create your form at forms.google.com and click **Send → link** (the short `forms.gle/...` link is fine).
2. Open `src/data.ts` and paste it between the quotes of `formUrl: ''`.
3. (Optional) Paste an email into `email: ''` to show an Email link in the footer.
4. Add your LinkedIn, Upwork and Fiverr links to `socials` (leave any you don't have empty and they stay hidden).
Your Google Form is already set. The Contact section has only the form button. If you fill in `email`, an "Email" link appears in the footer.

## Custom domain (later)
Add a file `public/CNAME` containing just your domain (e.g. `www.example.com`), set the domain in GitHub → Settings → Pages, and configure DNS as GitHub explains. The site detects the file and switches its URLs automatically.

## Google Search Console
1. Go to search.google.com/search-console and add your site as a **URL prefix** property (your full site address).
2. Verify ownership. The easiest is the **HTML tag** method: copy the `<meta name="google-site-verification" ...>` line into `src/layouts/Base.astro` inside `<head>`, push, then click Verify. (With a custom domain you can use the DNS method instead.)
3. **Sitemaps** → submit `sitemap-index.xml` (full address: `https://…/sitemap-index.xml`).
4. **URL Inspection** → paste a page address → "Request indexing" for key pages.
5. Check **Pages** and **Performance** reports over the following weeks.
Google decides what to index and when. Nothing here can guarantee indexing or rankings.

## Commands
`npm run dev` (live preview) · `npm run validate` (check projects) · `npm run build` (make the site in `dist/`) · `npm run preview` (view the built site)

## Notes on the starter content
The 8 projects are **starter practice-project write-ups** with a short, generic description of each automation. Edit them to match what you actually built, **check that the listed tools and n8n nodes are the ones you really used**, add your real screenshots, demo videos and results, and delete anything that isn't true. Until you add screenshots or a video, each case study shows a clearly labeled placeholder. Their cover images are abstract illustrated graphics, not screenshots of your workflows.
