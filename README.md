# Vaibhav Gupta — Personal Portfolio (Local Draft)

Clean, responsive, zero-dependency personal portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — ready for free hosting on **GitHub Pages** (`https://vaibhavgupta2008.github.io/`) whenever you approve deploying it.

## Folder Structure

```text
vaibhav-portfolio/
├── index.html           # Semantic page layout (Hero, About, Projects, Skills, Credentials, Contact)
├── styles.css           # Dark & Light theme tokens, responsive grid, subtle animations
├── script.js            # Theme toggle, project filters, details modal, scroll spy, copy email
├── assets/
│   ├── hero-bg.jpg      # Blurred real DSLR coding backdrop matching LinkedIn/GitHub banners
│   └── favicon.svg      # Minimal "VG" vector browser tab icon
└── README.md            # This guide
```

## Preview Locally

Simply double-click **`index.html`** in File Explorer to open it in Chrome/Edge — no npm, Node.js, or build step required.

## How to Customize

- **Update bio/text/links:** Edit `index.html`.
- **Add or edit project details (modal popup):** Edit `PROJECT_DETAILS` at the top of `script.js`.
- **Change colors:** Edit `:root` CSS variables at the top of `styles.css`.

## How Deployment Works (When Ready)

1. Create a public GitHub repo named exactly **`vaibhavgupta2008.github.io`**.
2. Push these files (`index.html`, `styles.css`, `script.js`, `assets/`) to `main`.
3. Enable **Settings → Pages → Branch: `main` / `(root)`**.
4. Within ~60 seconds, your site goes live for free at **`https://vaibhavgupta2008.github.io/`**.
5. Add that URL to your **LinkedIn Contact Info** and **GitHub Profile Website**!
