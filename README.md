# Luxury Minecraft Plushie Launch Page

A state-of-the-art, high-performance product landing page inspired by premium tech launches (like Apple, Nike, and modern SaaSSpec sheets). It features a fullscreen, sticky, scroll-bound 3D product animation canvas, cursor-tracking glassmorphic cards, drifting abyssal glow nebulas, a magnetic glowing order button, and an autohide floating navigation header.

---

## ⚡ Features

1. **Scroll-Bound Canvas Animation Engine:**
   - Preloads all 240 product animation frames asynchronously on startup with a loading progress bar.
   - Uses linear interpolation (lerp) easing within a `requestAnimationFrame` loop to smooth scrolling and eliminate frame stutter.
   - Leverages a custom **Cover Fit** math algorithm to ensure the canvas fills the entire viewport dynamically on all devices.

2. **Scroll-Linked Cinematic Text Overlays:**
   - Luxury tech-spec labels rise and fade in/out dynamically at specific scroll heights (linked directly to the model's rotation).

3. **Drifting Space Nebulae:**
   - 3 massive, drifting ambient glowing background orbs that pulse and move dynamically, providing spatial depth.

4. **Vercel-Style Cursor Light Fields:**
   - Glassmorphic spec cards calculate mouse coordinates to cast radial highlight glows that follow the cursor, combined with responsive 3D tilt.

5. **Magnetic Conic Laser Button:**
   - An "Order Now" button wrapping a conic border laser that magnetically floats toward nearby cursor hover positions.

6. **Autohide Floating Navbar:**
   - Fixed header menu that hides smoothly when scrolling down and reappears immediately when scrolling up.

---

## 📁 Repository Structure

- `index.html` - Core HTML layout and structure.
- `style.css` - Custom design system tokens, keyframes, layout grids, and animations.
- `app.js` - Canvas cover fit, scroll-lerp animation ticks, 3D card tilt tracking, and magnetic buttons.
- `logo.png` - The signature brand logo.
- `ezgif-frame-001.jpg` to `ezgif-frame-240.jpg` - The 240 product animation JPG frames.

---

## 🚀 Instant Deployment Guide

This project is built using 100% standard, client-side vanilla web technologies (HTML5, CSS3, and modern JS). All asset paths are fully relative (`./`), allowing you to deploy it **instantly with zero configuration** on any host!

### Option 1: GitHub Pages (Recommended)
1. In this repository, go to **Settings** > **Pages** (under the Code and automation section).
2. Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
3. Under **Branch**, select `main` (or `master`) and folder `/ (root)`.
4. Click **Save**. Within a few minutes, your site will be live!

### Option 2: Vercel / Netlify
1. Go to your [Vercel Dashboard](https://vercel.com/) or [Netlify Dashboard](https://www.netlify.com/).
2. Click **Add New** > **Project** and import this GitHub repository.
3. Keep the default settings (Build command: *None*, Publish directory: *root*).
4. Click **Deploy**. Vercel/Netlify will host the site instantly on a global CDN!

---

## 🛠️ Local Development

To run the site locally, launch a simple HTTP server in the root folder:

### Using Python:
```bash
python -m http.server 8080
```

### Using Node.js (npx):
```bash
npx http-server -p 8080
```
Then visit `http://localhost:8080/` in your browser.
