# Personal website plan

**Website:** https://tyrpakleo.github.io  
**Status:** Private working document; keep out of the public repository and website.

## 1. Purpose

Build a concise professional academic website that presents my research, makes my work easy to discover, and gives me a permanent place to publish mathematical and machine learning articles. The main audiences are academics, research collaborators and potential employers.

The website should reflect my interests in probability, stochastic processes, statistics and machine learning without becoming a long online CV.

## 2. Website structure

| Page | Source | Content |
| --- | --- | --- |
| Home | `index.md` | Short biography, Oxford DPhil affiliation, research interests, selected work and contact links. |
| Research | `research.md` | Publications, preprints, research projects, talks and links to publicly available code. |
| Teaching | `teaching.md` | Teaching experience, courses, lecture notes and public educational resources. |
| Blog | `blog.md` | Automatically generated list of mathematical and ML articles from `_posts/`. |
| CV | `cv.md` | Short professional overview and downloadable public CV. |

Contact information and links to GitHub, Google Scholar and LinkedIn can appear on the homepage or in a shared footer rather than on a separate page.

## 3. Design principles

- Minimal academic design with a white or off-white background, dark text and a restrained accent colour.
- Readable typography, generous whitespace and an article width of approximately 700–800 px.
- Consistent navigation: Home, Research, Teaching, Blog, CV.
- Responsive layout with equations readable on mobile devices.
- Optional professional photograph on the homepage.
- Avoid unnecessary animations, dependencies and decorative elements.

## 4. Technical architecture

Use GitHub Pages with Jekyll, Markdown (kramdown) and MathJax. Jekyll converts Markdown to HTML and applies the shared layout; MathJax renders LaTeX equations. No paid hosting, database or JavaScript framework is necessary.

### Target repository structure

```text
tyrpakleo.github.io/
├── _config.yml
├── _layouts/
│   └── default.html
├── _posts/
│   └── YYYY-MM-DD-lookdown-construction.md
├── assets/
│   ├── css/
│   │   └── style.css
│   └── cv.pdf
├── index.md
├── research.md
├── teaching.md
├── blog.md
├── cv.md
├── README.md
├── .gitignore
└── PLAN.md                       # Local only; never commit
```

Use the actual publication date in the Lookdown post filename. Preserve its existing public URL with the front matter:

```yaml
---
layout: default
title: Lookdown Construction
permalink: /lookdown_construction.html
---
```

Use the shared layout for navigation and MathJax configuration, and the shared stylesheet for the visual design. Generate the blog index automatically using `site.posts` in Liquid.

## 5. Implementation checklist

### Phase 1 — Foundation

- [ ] Configure GitHub Pages to publish from `main` and `/ (root)`.
- [ ] Create `_config.yml`, `_layouts/default.html` and `assets/css/style.css`.
- [ ] Configure MathJax and test inline and displayed LaTeX equations.
- [ ] Add all five main pages to the shared navigation.
- [ ] Set up `.gitignore` and Jekyll exclusions for private planning files.
- [ ] Check that the GitHub Pages build succeeds.

### Phase 2 — Homepage

- [ ] Replace `index.html` with `index.md` (do not keep both generating the same homepage).
- [ ] Write a concise biography, research interests and affiliation.
- [ ] Add verified professional links and contact information.
- [ ] Decide whether to include a photograph.

### Phase 3 — Research, teaching and CV

- [ ] Populate the research page with publications, preprints and selected projects.
- [ ] Add research summaries on stochastic processes, mathematical population genetics, Schrödinger bridges and energy-based models where appropriate.
- [ ] Populate the teaching page with verified teaching experience and resources.
- [ ] Prepare a public-safe CV and link it from `cv.md`.
- [ ] Add links to papers, code and talks where publicly available.
- [ ] Publish only material cleared for public release.

### Phase 4 — Mathematical blog

- [ ] Move the existing Lookdown construction Markdown article into `_posts/` using Jekyll's dated filename convention.
- [ ] Add front matter and preserve the existing `/lookdown_construction.html` permalink.
- [ ] Remove the old standalone HTML file after migrating its content, avoiding conflicting output paths.
- [ ] Configure `blog.md` to list posts automatically in reverse chronological order.
- [ ] Check that all equations, figures and references in the migrated article work.
- [ ] Write future articles on probability, statistics and machine learning.

### Phase 5 — Quality checks

- [ ] Check desktop and mobile layouts, navigation, readability and accessibility.
- [ ] Verify links, CV downloads, article URLs and mathematical rendering.
- [ ] Check GitHub Actions for a successful deployment.
- [ ] Confirm that private files are absent from both the public repository and the published site.

## 6. Private planning and maintenance

Add the following to `.gitignore` before committing:

```gitignore
/PLAN.md
/PLAN.pdf
/_site/
/.jekyll-cache/
/.jekyll-metadata
/.sass-cache/
/.bundle/
/vendor/bundle/
```

Also include the planning files in the `exclude` list in `_config.yml` so local Jekyll builds do not publish them:

```yaml
exclude:
  - PLAN.md
  - PLAN.pdf
  - README.md
```

Check that the plan is ignored with `git check-ignore PLAN.md` and inspect `git status` before committing. Ignoring a file does not remove it from previous commits or stop tracking an already tracked file. A public repository cannot contain a genuinely private tracked file. If I need to synchronise this plan across computers, keep a copy in a separate private repository.

For each new article: write Markdown, check equations and links, commit public files, push and confirm the deployment. Review the homepage, research, teaching and CV pages when my work or experience changes.

## 7. Open decisions

- Exact biography and professional photograph.
- Publication list and research projects to feature.
- Teaching experience and resources to include.
- Public CV version and contact details.
- Final typography, accent colour and layout.

## 8. Documentation

- [GitHub Pages and Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll)
- [Jekyll documentation](https://jekyllrb.com/docs/)
- [MathJax configuration](https://docs.mathjax.org/en/stable/web/configuration.html)
- [Kramdown mathematical syntax](https://kramdown.gettalong.org/syntax.html#math-blocks)
