# 🌐 Personal Portfolio

A modern multilingual portfolio website built with React, TypeScript and Tailwind CSS.

Live demo: (add your Vercel link here)

---

## 🚀 Tech Stack

- ⚛ React
- 🟦 TypeScript
- 🎨 Tailwind CSS
- 🌍 i18next (EN / UK localization)
- 🧭 React Router (SEO-friendly routing `/en` `/uk`)
- 🧩 shadcn/ui components
- ⚡ Vite

---

## ✨ Features

- Multilingual support (English / Ukrainian)
- SEO-friendly language routing
- Fully responsive design
- Projects filtering by technology
- Reusable ProjectCard component
- Contact form with validation state
- Clean component-based architecture
- Dark mode ready

---

## 📂 Project Structure

src/
│
├── app/ # Router configuration
├── components/ # Reusable UI components
├── layouts/ # Layout components
├── pages/ # Home, Projects, Skills, Contacts
├── data/ # Static data (projects, skills)
├── i18n/ # Localization setup
├── types/ # TypeScript types
│
public/
└── locales/
├── en/
└── uk/

---

## 🌍 Localization

The project uses `i18next` with lazy-loaded translations.

Supported languages:

- English → `/en`
- Ukrainian → `/uk`

Language is synchronized with the URL.

---

## 🧠 Architecture Highlights

- Component-based structure
- Separation of UI and data
- Type-safe project models
- Centralized translation files
- Clean routing with layout system

---

## 📸 Pages

### 🏠 Home
Introduction, call-to-action and quick overview.

### 💼 Projects
Project cards with:
- Tech stack badges
- Key features
- GitHub / Live links
- Filtering by tags

### 🛠 Skills
Categorized technical skills:
- Frontend
- Styling
- API
- Tools
- Engineering principles

### 📬 Contacts
- Contact information
- Social links
- Contact form
- Availability status

---

## 🛠 Installation

```bash
npm install
npm run dev