# 🍿 Movie Night Matcher — Collaborative Tinder-Style Movie Discovery

A sleek, swipe-to-match web application built with **Next.js (App Router)**, **TypeScript**, **Framer Motion**, and the **TMDB (The Movie Database) API**. Designed to solve the *"What should we watch?"* debate with smooth gesture physics, live movie catalogs, streaming availability tags, and match celebrations[cite: 2, 4].

---

## ✨ Features

- **Tinder-Style Gesture Swipe Deck:** Built with Framer Motion for realistic card rotations, drag constraints, and smooth swipe thresholds[cite: 2, 4].
- **Dynamic TMDB Catalog & Filtering:** Real-time trending lists and genre filtering across Action, Comedy, Horror, Sci-Fi, Drama, and Animation[cite: 2, 4].
- **Instant Match Modal & Confetti:** Celebratory matching dialog with dynamic watch provider lookup (Netflix, Prime, Disney+)[cite: 2, 4].
- **Modern Minimalist UI:** Studio dark-mode aesthetic with tactile controls and clean typography.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router), React, TypeScript[cite: 2, 4]
- **Styling & Animations:** Tailwind CSS, Framer Motion, Canvas-Confetti
- **Movie Data & Streaming API:** TMDB API (The Movie Database)[cite: 2, 4]
- **Icons:** Lucide React

---

## 🚀 Getting Started

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/<YOUR_GITHUB_USERNAME>/movie-night-matcher.git
cd movie-night-matcher
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory:
\`\`\`env
TMDB_API_KEY=your_tmdb_api_key_here
NEXT_PUBLIC_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p
\`\`\`

### 4. Run Development Server
\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📄 License
MIT