# rossk05.github.io

Personal engineering portfolio of **Ross Koutsounis**, hosted on GitHub Pages.

**Live site:** https://rossk05.github.io

Hand-built in plain HTML and CSS (no frameworks), with help from Claude.

## Structure

```
index.html            Landing (name + contact) and the grid of project boxes
css/style.css         All styles for the site
js/site.js            Box-expand animation and full-screen photo viewer
projects/             One page per project
images/<project>/     Photos for each project
```

## Adding a project

1. Copy any page in `projects/` and rename it, e.g. `projects/new-project.html`.
2. Replace the name, details, text and gallery captions.
3. Put photos in `images/new-project/` and swap each placeholder for
   `<img src="../images/new-project/photo.jpg" alt="Description">`.
4. Add a new `<a class="card">` box to the grid in `index.html`.
5. Commit and push. The site updates within a couple of minutes.

## Changing the look

Colours, fonts and corner radius are set as variables at the top of `css/style.css`.
Changing them updates every page.
