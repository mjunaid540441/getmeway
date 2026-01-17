# GetMeWay - Portfolio Website

A modern, professional single-page portfolio website built with Next.js, React, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Mobile-first approach that works on all devices
- **Dark Mode**: Automatic dark mode toggle with system preference support
- **Smooth Scrolling**: Seamless navigation between sections
- **Modern UI**: Professional and clean interface using Tailwind CSS
- **Contact Form**: Functional contact form for client inquiries
- **Project Showcase**: Highlight your best projects with descriptions and tech stacks
- **Tech Stack Display**: Showcase technologies you work with

## 📋 Sections

1. **Hero Section** - Eye-catching introduction with CTAs
2. **About** - Company overview and values
3. **Services** - Detailed service offerings
4. **Tech Stack** - Technologies and tools used
5. **Projects** - Portfolio of completed projects
6. **Contact** - Contact form and social links
7. **Footer** - Navigation and company info

## 🛠️ Tech Stack

- **Next.js 14+** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Node.js** - Runtime environment

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Project Structure

```
portfolio/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── TechStack.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── DarkModeToggle.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── public/
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🚀 Deployment

Deploy to Vercel (recommended):

```bash
npm install -g vercel
vercel
```

Or use any other hosting platform like Netlify, AWS, or GitHub Pages.

## 📝 Customization

1. **Update Company Info**: Edit `app/components/Footer.tsx` and `app/page.tsx`
2. **Change Colors**: Modify `tailwind.config.js` theme colors
3. **Update Projects**: Edit `app/components/Projects.tsx`
4. **Add Social Links**: Update links in `Footer.tsx` and `DarkModeToggle.tsx`

## 📧 Contact Form

The contact form currently logs data to console. To integrate with a backend service:

1. Set up a backend API endpoint
2. Update `app/components/Contact.tsx` to send data to your endpoint
3. Add environment variables in `.env.local`

## 🎨 Customization Guide

### Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#2563eb',
      secondary: '#1e40af',
    },
  },
}
```

### Fonts
Update `app/globals.css` to use Google Fonts or system fonts.

## 📱 Responsive Design

- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up

## ✨ Features Added

- ✅ Smooth scroll navigation
- ✅ Responsive design
- ✅ Dark mode with localStorage persistence
- ✅ Contact form validation
- ✅ Service cards
- ✅ Project portfolio
- ✅ Tech stack showcase
- ✅ Beautiful animations and transitions

## 📄 License

This project is open source and available under the MIT License.

## 👤 Created by

GetMeWay - Building Smart Digital Solutions

---

**Happy coding!** 🎉
