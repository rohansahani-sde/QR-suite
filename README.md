# QR Suite ── Generate Beautiful QR Codes Instantly

**QR Suite** is a modern, fast, and fully customizable QR code generator. Built as a premium web application, it allows users to instantly create, style, and download QR codes for websites, plain text, emails, SMS, location coords, contact details, and more. It includes a robust design customizer, logo-embedding functionality, a local history manager, and a fully functional contact portal.

---

## Key Features

- ✨ **Multiple QR Types**: Create QR codes for:
  - **Websites**: URL link sharing.
  - **Text**: Custom plain text messages.
  - **Emails**: Pre-filled email addresses, subjects, and body messages.
  - **Phones & SMS**: Call dialing or compose SMS templates.
  - **Locations**: Latitude and longitude GPS encoding.
  - **Contacts (vCard)**: Share names, phones, emails, and company websites instantly.
- 🎨 **Branding & Customization**:
  - Customize foreground and background colors in real-time.
  - Change QR dimensions.
  - Overlay standard brand logos (Amazon, Instagram, LinkedIn) or upload custom logo files. Auto-promotes error correction to high (**H**) for optimal scanning when embedding logos.
- 💾 **Local History Slots**: Save generated QRs to a 10-slot local history drawer to reuse, download, open, or delete them.
- 📬 **Interactive Contact Portal (`/contact`)**:
  - A beautiful, responsive contact page matching the theme.
  - Fully integrated with **Formspree** via asynchronous AJAX fetch requests (with submit state spinners and success card checkmark animations).
- 🚀 **Premium Visual Design**: Built using HSL-tailored colors, smooth gradients, clean glassmorphic cards, Outfit typography, and micro-interactions powered by **GSAP**.
- 🛠️ **Deployment Ready**: Fully configured out-of-the-box for page reloading and client routing on Vercel and Netlify.

---

## Technology Stack

- **Core**: React 19, Javascript (ES6+)
- **Build Tool**: Vite 8
- **Styling**: TailwindCSS, PostCSS, Autoprefixer
- **Animations**: GSAP (GreenSock Animation Platform) & GSAP ScrollTrigger
- **Icons**: Lucide React
- **QR Generation Engine**: `qrcode`

---

## Getting Started

### 1. Installation
Clone the repository and install the dependencies:
```bash
npm install
```

### 2. Configuration
Create a `.env` file in the root directory (based on `.env.example`):
```bash
cp .env.example .env
```
Inside `.env`, configure your Formspree Form ID:
```env
VITE_FORMSPREE_ID=your_formspree_form_id_here
```

### 3. Local Development
Run the local Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build and Production Bundle
Compile the production build with optimized asset minification and bundler optimizations:
```bash
npm run build
```
You can preview the built production bundle locally using:
```bash
npm run preview
```

---

## Deployment Configuration

This SPA (Single Page Application) utilizes client-side history-state routing (direct access on `/contact`). To support page refreshing and direct URLs, fallback rewrite rules have been established:

- **Vercel**: Handled automatically via [vercel.json](vercel.json).
- **Netlify**: Handled automatically via [public/_redirects](public/_redirects).

---

## Developer

- **Rohan Sahani**
- **GitHub**: [@rohansahani-sde](https://github.com/rohansahani-sde)
- **LinkedIn**: [Rohan Sahani](https://linkedin.com/in/rohansahani/)
- **Email**: [sahanirohan313@gmail.com](mailto:sahanirohan313@gmail.com)
