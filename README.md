# VORTEX | Bugatti-Inspired Hypercar Website

A highly modern, dark-themed frontend website showcasing premium hypercars. This project features cinematic animations, a buttery-smooth rotating background car tied to your scroll position, and a bespoke Ken-Burns style image carousel—all built with Vanilla HTML, CSS, and JS!

## 🚀 Features

* **Dynamic Parallax Background Car:** As you scroll down the page, a massive, sleek hypercar dynamically rotates in the background. It elegantly parks itself perfectly straight into an empty viewport gap just before the footer appears.
* **Cinematic Hero Carousel:** Mimics the high-end feel of video backgrounds using lightweight, high-fidelity images and smooth CSS Keyframe Ken-Burns scaling.
* **Scroll-Reveal Interactivity:** Content smartly fades and slides up smoothly as it enters the viewport.
* **Zero Dependencies:** Pure, deeply optimized HTML5, CSS3, and ES6 Javascript. No React. No Tailwind overhead. No JQuery.

---

## 📂 Project Structure

```
/Car
├── index.html        # Main markup encompassing the entire Single Page layout.
├── style.css         # Styling, dark mode, CSS animations, and keyframes.
├── script.js         # Vanilla JS logic for the Carousel and Scroll mechanics.
└── /assets           # Auto-generated 8K HD images for the website.
    ├── hero_car.png            (The spinning background car)
    ├── carousel_1.png          (Hero carousel sliding photos)
    ├── team_1.png              (Team headshots)
    └── showcase_1.png          (Car models grid photos)
```

---

## 🛠️ How to View & Run Locally

Because the project uses pure Vanilla files, you can simply open `index.html` in any browser. However, for the best experience (and to avoid local CORS issues when loading future local JSON or JS modules), it's highly recommended to serve it via a local development server.

1. **Option 1 (VS Code):** Install the **Live Server** extension. Right-click `index.html` and select "Open with Live Server".
2. **Option 2 (Python):** Open your terminal, navigate to this folder, and run:
   ```bash
   python -m http.server 8080
   ```
   Then navigate to `http://localhost:8080` in your web browser.

---

## 🎨 How to Modify & Extend

### 1. Changing the Design & Colors
All core coloring and layout rules are stored at the very top of `style.css` in the `:root` variables:
```css
:root {
    --bg-dark: #070707;
    --bg-card: #151515;
    --accent: #2e6ff2; /* Change this to red, green, etc., to change the accent tint! */
}
```

### 2. Replacing the Images
If you want to use your own car models or team photos:
1. Simply drop your new `.png` or `.jpg` into the `assets/` folder.
2. Ensure they are given the same name (e.g., replace `hero_car.png`), OR change the path references inside `index.html`.
*Note: Make sure your `hero_car.png` has a **transparent background** for the best rotating parallax effect!*

### 3. Adjusting the Background Car Rotation Speed
Open up `script.js` and locate the `window.addEventListener('scroll', () => { ... } )` function.
You'll see variables that use the value `0.05`:
```javascript
const rotation = window.scrollY * 0.05; 
```
* **To make it spin faster:** Increase the mutliplier to `0.1` or `0.2`
* **To make it spin slower:** Decrease it to `0.02`

### 4. Adding more Carousel Slides
1. Open `index.html` and locate the `<header id="home" class="hero-carousel">`.
2. Copy and paste one of the `<div class="carousel-slide">` blocks. Change its inline `background-image` style.
3. Don't forget to add another `<span class="dot" data-index="3"></span>` to the indicators section!
4. The JS algorithm automatically counts the slides, so there is no need to update `script.js`.
