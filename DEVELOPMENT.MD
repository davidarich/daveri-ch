# Development

The site is built with [Eleventy](https://www.11ty.dev/) from `src/` into `docs/`, which GitHub Pages serves. Don't edit files in `docs/` directly; they are overwritten on every build.

## Commands

```sh
npm install      # first time only
npm run dev      # build, serve at http://localhost:8080, rebuild + reload on changes
npm run build    # one-off build of HTML and Tailwind CSS
```

Both commands also rebuild `docs/publish.css` with Tailwind, so there is no separate CSS watch step. Commit the updated `docs/` output along with your source changes.

On Windows, a PowerShell script policy bypass may be required to run the scripts

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

## Layout

| Path                            | Purpose                                                                       |
| ------------------------------- | ----------------------------------------------------------------------------- |
| `src/_includes/base.njk`        | Shared page shell: `<head>`, header/nav, footer, scripts                      |
| `src/_includes/scripts/`        | JavaScript inlined into every page                                            |
| `src/_data/nav.json`            | Nav items (`label`, `url`); the item matching the current page is highlighted |
| `src/_data/projects.json`       | Projects shown on the homepage cards and the projects page                    |
| `src/_data/experience.json`     | Jobs shown on the homepage timeline and the experience page                   |
| `src/_data/certifications.json` | Certification cards on the homepage                                           |
| `src/index.njk`                 | Homepage content                                                              |
| `src/projects.njk`              | Projects page content                                                         |
| `src/experience.njk`            | Experience page content                                                       |
| `src/source.css`                | Tailwind source, built to `docs/publish.css`                                  |
| `src/images/`, `src/CNAME`      | Copied to `docs/` unchanged                                                   |

## Adding a page

Create `src/<name>.njk`:

```html
---
layout: base.njk
title: Page Title — Dave Rich
description: One-sentence description for search engines.
permalink: /<name>.html
---

<div class="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8">…</div>
```

To add it to the nav, add an entry with its `label` and `url` to `src/_data/nav.json`.

## Project and experience details

Each project in `src/_data/projects.json` has two separate descriptions:

- `summary`: a short blurb shown on the homepage card and at the top of the project's entry on the projects page.
- `details`: an array of strings shown only on the projects page, each as a bullet point under the summary. Leave it empty (`[]`) for no bullets.

Set `role` to your role on the project to show it under a "Role" heading on the projects page; leave it empty (`""`) to hide it.

Set `highlighted` to `true` to show a project's card on the homepage, or `false` to list it only on the projects page.

```json
"highlighted": true,
"role": "Lead developer",
"summary": "One or two sentences for the homepage card.",
"details": ["First detail…", "Second detail…"]
```

Certifications on the homepage come from `src/_data/certifications.json`. Each has `name`, `issuer`, `date`, `inProgress` and `icon`:

- `inProgress: true` shows the icon in a dashed outline; `false` shows it in a solid green box.
- An `icon` containing `#` (e.g. `images/cka.svg#wheel`) points to an element inside an SVG file and is drawn with `<svg><use>`, so it takes the theme's green. Any other path (e.g. `images/ckad.png`) is shown as a plain `<img>`.

`src/_data/experience.json` works the same way as projects: `summary` appears on the homepage timeline and at the top of each job on the experience page, and `details` are bullet points shown only on the experience page. Each job also has `title`, `dates`, `location`, and an optional `company` (shown as "Company, Location").
