# Happy Birthday, Ahmad ♡

A free, mobile-friendly birthday scrapbook website. Built with plain HTML, CSS and JavaScript.

## 1. Add your own media

Keep the filenames exactly as shown, or update the matching paths in `index.html`.

- Video: `assets/video/our-video.mp4`
- Music: `assets/music/our-song.mp3`
- Optional hero photo: replace the photo-placeholder in `index.html` with an `<img>` tag and place the image in `assets/images/`.
- Optional video poster: `assets/images/video-poster.jpg`

For a large video, an unlisted YouTube embed is often easier than committing a large MP4 to GitHub. If you use YouTube, replace the `<video>` element with YouTube's embed iframe. Unlisted videos can be viewed by anyone who has the link.

## 2. Personalize the 24 reasons

Open `script.js`. At the top, edit the 24 strings in the `reasons` array. Keep exactly 24 entries.

## 3. Personalize the letter

Open `index.html` and edit the text inside `<article class="letter-content">`.

## 4. Change the name or date

Search in `index.html` for `Ahmad` and `27 December 2026` / `27 · 12 · 2026` and update if needed.

## 5. Preview locally

Open the folder in VS Code. Install the free **Live Server** extension, right-click `index.html`, then choose **Open with Live Server**. You can also open `index.html` directly in a browser, but Live Server is more reliable for media paths.

## 6. Publish free with GitHub Pages

1. Create a public GitHub repository named `happy-birthday-afg`.
2. Upload the contents of this folder (not the folder itself) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your link will look like `https://YOUR-USERNAME.github.io/happy-birthday-afg/`.

## Notes

- GitHub Pages hosts static websites for free.
- Keep the repository public for the free GitHub Pages workflow described above.
- Do not commit private photos or anything you would not want accessible to anyone with the site URL.
- Autoplay is restricted by browsers. Music and video are attempted after the visitor clicks **Open your surprise**; the music toggle remains available if autoplay is blocked.
- Google Fonts requires an internet connection; the page has fallback fonts if unavailable.