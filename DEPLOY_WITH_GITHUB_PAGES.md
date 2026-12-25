# GitHub Pages Deployment

The `git` folder contains the publishable site files. From the source `html/` folder, refresh it before pushing:

```sh
bash scripts/copy_html_to_git.sh
```

Push the **contents** of `git/` to the root of a GitHub repository, then select that repository's default branch and `/ (root)` under **Settings → Pages → Build and deployment**.

The copy script creates `404.html` from `index.html`. GitHub Pages uses it to serve direct demo routes such as `/d01`, `/d02`, and `/d03`; the app also detects the site's base path so project Pages URLs work under `/<repository>/`.

The demo loads Three.js and Google Fonts from external CDNs, so visitors need an internet connection.
