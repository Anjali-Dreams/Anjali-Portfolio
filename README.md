# Anjali Kumari Rauniyar - Developer Portfolio

![Portfolio Banner](./public/images/image.jpeg)

Welcome to the official repository for my personal developer portfolio! This project serves as a digital resume, a project showcase, and a sandbox for my frontend development skills. It is designed to be highly interactive, modern, and reflective of my passion for creating exceptional digital experiences.

---

## 📖 Table of Contents

1. [About The Project](#about-the-project)
2. [Key Features](#key-features)
3. [Architecture & Technologies](#architecture--technologies)
4. [Project Structure](#project-structure)
5. [Getting Started (Local Development)](#getting-started-local-development)
6. [Available Scripts](#available-scripts)
7. [Deployment](#deployment)
8. [Performance Optimization](#performance-optimization)
9. [Design System](#design-system)
10. [Future Roadmap](#future-roadmap)
11. [Contributing](#contributing)
12. [License](#license)
13. [Contact](#contact)

---

## 🌟 About The Project

As a Full Stack Developer, Data Analyst, and AI/ML Enthusiast, I needed a centralized place to showcase my diverse skill set. This portfolio is built from the ground up using the latest web technologies to ensure a fast, accessible, and visually stunning experience.

It goes beyond a simple static page by incorporating advanced animations, dynamic routing, and a highly responsive design that looks great on mobile, tablet, and desktop devices alike.

### Why Next.js?

I chose Next.js 14 for this project because of its powerful App Router, built-in image optimization, and server-side rendering capabilities. This ensures that the portfolio is not only fast but also highly optimized for search engines (SEO).

---

## ✨ Key Features

- **Modern Tech Stack**: Built with React 18, Next.js 14, and TypeScript.
- **Responsive Design**: Fully mobile-first design using Tailwind CSS.
- **Advanced Animations**: Fluid, physics-based animations powered by Framer Motion and GSAP.
- **Dynamic Routing**: Seamless page transitions and dynamic content loading.
- **Image Optimization**: Utilizes Next.js `<Image />` component for automatic WebP/AVIF conversion and lazy loading.
- **Custom Cursor**: A unique, interactive custom cursor that responds to hover states.
- **Scroll Progress Indicator**: Visual feedback on scroll depth.
- **Dark Mode Optimized**: Deep, immersive color palette suited for modern developer aesthetics.
- **Type-Safe**: 100% written in TypeScript to ensure code quality and prevent runtime errors.
- **Secure**: Pre-configured with industry-standard security headers via `vercel.json`.

---

## 🏗️ Architecture & Technologies

This project is built on a robust, modern frontend stack:

### Core
- **[Next.js (v14)](https://nextjs.org/)**: The React framework for production.
- **[React (v18)](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: Strongly typed programming language that builds on JavaScript.

### Styling
- **[Tailwind CSS (v3.4)](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[PostCSS](https://postcss.org/)**: A tool for transforming CSS with JavaScript.

### Animation & 3D
- **[Framer Motion](https://www.framer.com/motion/)**: A production-ready motion library for React.
- **[GSAP](https://gsap.com/)**: Professional-grade animation for the modern web.
- **[Three.js](https://threejs.org/)**: A cross-browser JavaScript library and application programming interface used to create and display animated 3D computer graphics in a web browser using WebGL.

### Icons
- **[Lucide React](https://lucide.dev/)**: Beautiful & consistent icons.

---

## 📁 Project Structure

The repository is organized as follows:

```text
portfolio/
├── public/                 # Static assets (images, svgs, favicon)
│   ├── images/             # Profile pictures and project screenshots
│   └── ...
├── src/
│   ├── app/                # Next.js App Router (pages, layout, globals.css)
│   ├── components/         # Reusable React components
│   │   ├── sections/       # Major page sections (Hero, About, Projects, etc.)
│   │   └── ui/             # Reusable UI elements (Navbar, Footer, Cursor, etc.)
│   └── ...
├── .gitignore              # Ignored files for git
├── package.json            # Project dependencies and scripts
├── postcss.config.mjs      # PostCSS configuration for Tailwind
├── tailwind.config.ts      # Tailwind CSS configuration and theme extensions
├── tsconfig.json           # TypeScript configuration
└── vercel.json             # Vercel deployment and security header configuration
```

---

## 🚀 Getting Started (Local Development)

To get a local copy up and running, follow these simple steps.

### Prerequisites

You will need Node.js installed on your machine.
- Node.js (v18.17 or higher recommended)
- npm (or yarn/pnpm)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Anjali-Dreams/Anjali-Portfolio.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd Anjali-Portfolio
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 📜 Available Scripts

In the project directory, you can run the following commands:

- `npm run dev`: Runs the app in the development mode.
- `npm run build`: Builds the app for production to the `.next` folder. It correctly bundles React in production mode and optimizes the build for the best performance.
- `npm run start`: Starts the Next.js production server. This must be run after `npm run build`.
- `npm run lint`: Runs ESLint to catch and fix potential issues in the codebase.

---

## 🌐 Deployment

This project is highly optimized for deployment on Vercel. 

### Deploying to Vercel

1. Push your code to a GitHub repository.
2. Log in to [Vercel](https://vercel.com/).
3. Click "Add New Project" and import your GitHub repository.
4. Vercel will automatically detect Next.js and configure the build settings (`npm run build` and `npm run install`).
5. Click "Deploy".

### Vercel Configuration (`vercel.json`)

The project includes a `vercel.json` file which handles:
- **cleanUrls**: Strips `.html` extensions from URLs.
- **trailingSlash**: Ensures consistency in URL routing.
- **Security Headers**: Includes headers like `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `X-XSS-Protection` to prevent common web vulnerabilities.

---

## ⚡ Performance Optimization

Performance is a first-class citizen in this portfolio:

- **Next.js Image Optimization**: All heavy images are routed through the Next.js `<Image />` component, ensuring they are served in modern formats (like WebP) and appropriately sized for the user's device.
- **Font Optimization**: Fonts are automatically optimized and preloaded by Next.js at build time, eliminating layout shifts (CLS).
- **Bundle Splitting**: Next.js automatically splits code by page, meaning users only load the JavaScript they need for the page they are viewing.

---

## 🎨 Design System

The design system is managed primarily through Tailwind CSS configuration (`tailwind.config.ts`).

- **Typography**: Uses clean, modern sans-serif fonts suitable for highly readable developer portfolios.
- **Colors**: Deep dark backgrounds contrasted with vibrant neon accents (cyan, purple) to create a cyberpunk/glassmorphism aesthetic.
- **Animations**: Reusable Framer Motion variants are used throughout to maintain consistency in how elements enter and exit the viewport.

---

## 🗺️ Future Roadmap

While the portfolio is fully functional, I have several features planned for future updates:

- [ ] **Blog Integration**: Add a Markdown/MDX based blog to share technical articles and tutorials.
- [ ] **Project Case Studies**: Expand the simple project cards into full, detailed case study pages.
- [ ] **Interactive 3D Elements**: Integrate more complex Three.js scenes into the background.
- [ ] **Localization (i18n)**: Support for multiple languages.
- [ ] **CMS Integration**: Connect to Sanity or Contentful for easier content management without code deploys.

---

## 🤝 Contributing

This is a personal portfolio, so direct contributions to the content are not expected. However, if you find a bug, a typo, or have a suggestion for improving the code architecture, feel free to open an issue or submit a pull request!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is currently for personal use. The source code is available for reference and inspiration, but please do not directly copy the design, content, and personal branding for your own portfolio. 

---

## 📬 Contact

I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.

- **Name:** Anjali Kumari Rauniyar
- **Email:** [anjalirauniyar246@gmail.com](mailto:anjalirauniyar246@gmail.com)
- **LinkedIn:** [Anjali Rauniyar](https://www.linkedin.com/in/anjali-rauniyar-a47412269)
- **GitHub:** [@Anjali-Dreams](https://github.com/Anjali-Dreams)

---

*Thank you for visiting my portfolio repository! Feel free to star ⭐ the repo if you found the code helpful!*
