# 💼 Subhashree Mishra - Portfolio Website

A modern, responsive portfolio website showcasing my work as a Frontend Developer and Computer Science student. Built with React, TypeScript, and Tailwind CSS featuring smooth animations, dark/light mode, and an elegant design.

![Portfolio Preview](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0.1-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🎨 **Modern UI/UX** - Clean, intuitive design with smooth animations
- 🌓 **Dark/Light Mode** - Toggle between themes with persistent settings
- 📱 **Fully Responsive** - Optimized for all devices (mobile, tablet, desktop)
- ⚡ **Fast Performance** - Built with Vite for lightning-fast load times
- 🎭 **Interactive Animations** - Framer Motion for smooth, engaging transitions
- 📧 **Contact Form** - Direct email integration via mailto
- 📄 **Resume Download** - Quick access to downloadable resume
- 🔗 **Social Links** - Connected to GitHub, LinkedIn, Instagram

## 🛠️ Technologies Used

### Frontend
- **React 18.3.1** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS 4.0** - Utility-first CSS framework

### UI Components & Animations
- **Framer Motion** - Animation library
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Embla Carousel** - Smooth carousel component

### Styling
- **PostCSS** - CSS processing
- **Autoprefixer** - Vendor prefixes
- **Custom Gradient System** - Pink, purple, blue gradient theme

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/subhashree45/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📦 Build for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

## 📂 Project Structure

```
Subhashree-portfolio/
├── components/           # React components
│   ├── AboutSection.tsx
│   ├── ContactSection.tsx
│   ├── EducationSection.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── PortfolioSection.tsx
│   ├── SkillsSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── figma/           # Custom components
│   └── ui/              # Reusable UI components
├── styles/              # Global styles
│   └── globals.css
├── public/              # Static assets
│   ├── subhashree.jpg
│   └── Subhashree_Mishra (1).pdf
├── App.tsx              # Main app component
├── main.tsx             # Entry point
├── index.html           # HTML template
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## 🎨 Sections

1. **Hero Section** - Dynamic role animation with call-to-action
2. **About Section** - Personal information, skills overview, and resume download
3. **Skills Section** - Technical skills categorized with progress bars
4. **Education Section** - Academic background and achievements
5. **Portfolio Section** - Featured projects with live demos
6. **Testimonials Section** - Client feedback carousel
7. **Contact Section** - Contact form and social links
8. **Footer** - Quick navigation and social media links

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** through Netlify's web interface or CLI

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   "homepage": "https://subhashree45.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## 📧 Contact

- **Email**: subhashreemishrs45@gmail.com
- **GitHub**: [github.com/subhashree45](https://github.com/subhashree45)
- **LinkedIn**: [linkedin.com/in/subhashree-mishra-421106283](https://www.linkedin.com/in/subhashree-mishra-421106283/)
- **Instagram**: [@subhashreemishra86](https://www.instagram.com/subhashreemishra86)

## 📝 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Icons by [Lucide](https://lucide.dev/)
- UI components by [Radix UI](https://www.radix-ui.com/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

Made with ❤️ by Subhashree Mishra © 2026
