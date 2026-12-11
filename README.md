# Thad_Oak Portfolio — Homepage Prototype

A responsive, static portfolio prototype built with HTML, CSS and vanilla JavaScript. It is designed to publish directly on GitHub Pages without a build step.

## Preview locally

1. Download and extract this folder.
2. Open `index.html` in a browser. (For best results, use a simple local server because project data is loaded from `projects.json`.)
3. Optional: in VS Code, install the Live Server extension and choose **Open with Live Server**.

## Publish on GitHub Pages (free)

1. Sign in at https://github.com/ and create a **Public** repository named exactly `YOUR-USERNAME.github.io`.
2. Upload all files and folders from this project to the repository root. Keep `index.html` at the top level.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then press **Save**.
6. Wait for GitHub Pages to publish. Your website URL will be `https://YOUR-USERNAME.github.io/`.

If you use a repository with another name, the URL will be `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. This prototype uses relative asset paths and should work in either location.

Official guide: https://docs.github.com/en/pages/quickstart

## Update your projects without editing code

1. Open your repository on GitHub.
2. Click `projects.json`.
3. Click the pencil icon (**Edit this file**).
4. Edit the project entries, then click **Commit changes**.
5. GitHub Pages will publish the update automatically after a short delay.

Each project has these fields:

- `title`: project title
- `category`: e.g. Short Film, Documentary, Trailer
- `year`: year or label
- `image`: path to thumbnail, e.g. `assets/dust-and-growth.jpg` (leave empty to use a designed placeholder)
- `url`: project page or video URL; currently links to the Contact section as a placeholder

To add a thumbnail, upload it into `assets/` in GitHub, then set its path in `projects.json`.

## Before public launch

- Replace `hello@example.com` in `index.html` with your real contact email.
- Add approved project thumbnails and video links.
- Add your final CV PDF under `assets/` and create a Resume link if desired.
- Verify every project credit and confirm you have permission to publish the footage/stills.
- The current project cards and biography are draft placeholders and should be reviewed before job applications.

## Important limitations

- GitHub Pages hosts static files only. There is no private admin dashboard, login, database, or server-side form processing.
- Editing `projects.json` through GitHub is simple but still means editing structured JSON. Keep commas and quotation marks valid.
- The contact button currently opens an email draft. It does not send messages to a database.
- This prototype does not include a CMS. A CMS can be added later, but a secure editor login needs an authentication service or a different hosting setup.
