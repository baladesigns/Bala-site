# Bhala Designs website - how to use it

Three pages: **Home** (index.html), **Videos** (videos.html), **About & Contact** (about.html).
Everything you see on them comes from ONE file: **content.js**. Open it in any text editor (Notepad is fine).

## Add a new video (30 seconds)

1. Open `content.js` and find the `videos:` list.
2. Copy one whole `{ ... },` block and paste it at the top of the list.
3. Change the title (English and Malayalam), the `series` id, the Instagram `url` and the `date` (YYYY-MM-DD).
4. Optional cover picture: save a screenshot of the reel into `images/thumbs/` and write its path in `thumb`, e.g. `"images/thumbs/foundation.jpg"`.
5. Save. The newest date always shows first. To remove a video, delete its block.

The six videos already there are samples - replace them with your real reels.

## Change any text, name your series, swap logo or photo

- Series names and descriptions: the `series:` list in `content.js`.
- Home intro, your story, badges: the `home:` and `about:` sections.
- Logo: put your logo in `images/` and change `logo:` at the top. `images/logo.svg` is only a placeholder mark.
- Your photo: put it in `images/` and write the file name in `about.photo`.
- Every text has `en:` (English) and `ml:` (Malayalam). Keep the quote marks and commas as they are.

## Make the contact form deliver to your inbox

Without setup, the form opens the visitor's email app. For a proper form, make a free account at
**web3forms.com** (paste the access key into `form.accessKey` and set `form.endpoint` to
`https://api.web3forms.com/submit`) or at **formspree.io** (paste your form link into `form.endpoint`).
Also double-check the email spelling in `contact.email`.

## Put it online for free

Any of these work, because the site is plain files (no server needed):

- **GitHub Pages** (best for editing later): upload the folder to a GitHub repository, turn on Pages in Settings. After that you can edit `content.js` right on github.com from your phone and the site updates in a minute.
- **Netlify Drop** (easiest first launch): drag this folder onto app.netlify.com/drop. To update, drag the folder again.
- **Cloudflare Pages**: connect a GitHub repository or upload the folder.

To preview on your computer, just double-click `index.html`.

## Later: a form-style editor

If you ever want a login page with forms instead of editing a file, a free tool such as Pages CMS or Decap CMS can be added on top of a GitHub-hosted copy of this site.
