# Hemanth Madu — Portfolio

**Live site:** [https://hemu-madu.github.io/Hemanth-Madu-Portfolio/](https://hemu-madu.github.io/Hemanth-Madu-Portfolio/)

This repository holds the source code for my personal portfolio. I built it to share my work in embedded systems—mostly bare-metal and FreeRTOS firmware on STM32, LPC2148, and ESP32 boards, along with Embedded Linux and character device driver development.

## What is on the site

- **About** — A short overview of what I work on, my core platforms, and a downloadable PDF copy of my resume.
- **System architecture** — Interactive diagrams walking through the Linux character device driver path, the FreeRTOS multi-sensor surveillance flow, and direct register-level STM32 peripheral access.
- **Technical skills** — Platforms, protocols, kernel tools, languages, and debugging workflows grouped by area.
- **Experience** — My work as an Embedded Systems Engineer at Bitsilica Pvt Ltd (June 2025 – October 2026, Hyderabad).
- **Projects** — Notes and architecture breakdowns for three projects: custom Linux 6.8.0 kernel compilation with an RTC character driver, a FreeRTOS multi-sensor surveillance system on STM32L476RG, and bare-metal GPIO/SPI/UART drivers with SD card CSV logging on STM32.
- **Education & leadership** — B.Tech in Computer Science and Engineering from PACE Institute of Technology and Sciences (May 2025, 8.63 / 10) and my term as Chair of the ACM Student Chapter.
- **Contact** — Direct email, phone, links, and a working contact form (with a `mailto:` fallback if form delivery is ever unavailable).

## Built with

- React 18 and Vite
- Tailwind CSS and Framer Motion
- Wouter for client-side routing
- Lucide icons
- EmailJS for contact form delivery
- GitHub Pages for hosting

It supports both dark and light themes and follows your system preference on first load.

## Run it locally

```bash
git clone https://github.com/hemu-madu/Hemanth-Madu-Portfolio.git
cd Hemanth-Madu-Portfolio
npm install
npm run dev
```

Then open `http://localhost:5000`.

## Build and deploy

```bash
npm run build:client
node ./node_modules/gh-pages/bin/gh-pages.js -d dist
```

Pushes to `main` are also wired to GitHub Actions (`.github/workflows/deploy.yml`).

## Contact

- Email: [hemanthmadu6454@gmail.com](mailto:hemanthmadu6454@gmail.com)
- LinkedIn: [linkedin.com/in/hemanth-madu](https://www.linkedin.com/in/hemanth-madu)
- GitHub: [github.com/hemu-madu](https://github.com/hemu-madu)
