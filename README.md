# Krafit Sports website

A responsive React + TypeScript + Vite + Tailwind CSS starter for Krafit Sports.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## GitHub Pages

1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Choose **GitHub Actions** as the build and deployment source.
4. Add a workflow that installs dependencies, runs `npm run build`, and publishes `dist/`.

For a repository published at `https://USERNAME.github.io/REPOSITORY/`, set Vite's `base` to `'/REPOSITORY/'` in `vite.config.ts` before building. For a custom domain or root-domain deployment, the default `/` base is appropriate.

## Contact form

The enquiry form is intentionally backend-free. It validates the required fields and opens WhatsApp with the enquiry text prefilled; the visitor reviews and sends the message in WhatsApp. No fake submission confirmation or server-side data storage is used.

## Images

The demo uses remotely hosted Unsplash image URLs. An internet connection is required to load them. Replace them with owned/licensed product photography before commercial launch. The gallery uses a lightbox; category cards lead to the contact enquiry section.

## Before launch

- Replace any visual references that do not accurately represent actual Krafit products.
- Confirm that all product imagery is owned, licensed, or otherwise cleared for commercial use.
- Add a real backend only if you need enquiries stored or emailed automatically.
