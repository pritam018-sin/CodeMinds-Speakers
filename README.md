# CodeMinds - Verified Sound Engineering

A premium, immersive web experience for high-end audio products. This project features a modern "scrollytelling" landing page, a dynamic product catalog, and a brand narrative section, all built with a focus on aesthetics and smooth user interactions.

![Project Preview](public/story_hero.png)

## 📸 Screenshots

| Home Page | Products Gallery |
|-----------|------------------|
| ![Home](public/images/screenshot_home.png) | ![Products](public/images/screenshot_products.png) |

| Story & Testimonials | Contact Page |
|----------------------|--------------|
| ![Story](public/images/screenshot_story.png) | ![Contact](public/images/screenshot_contact.png) |


## 🚀 Features

*   **Immersive Hero Section**: 3D-style scroll animations that disassemble the speaker component-by-component as you scroll.
*   **Premium Product Gallery**: A responsive grid layout featuring glassmorphism cards and hover effects.
*   **Dynamic Product Details**: dedicated, route-based detail pages for every product with simulated specs and "add to cart" actions.
*   **Brand Storytelling**: A "Stock" page featuring abstract visualizations and a testimonial section with real-world reviews.
*   **Contact Interface**: A sleek, split-layout contact form with interactive inputs.
*   **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices.

## 🛠️ Technology Stack

*   **Framework**: [React 19](https://react.dev/) (Vite)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Routing**: [React Router DOM](https://reactrouter.com/)
*   **Icons**: Heroicons / SVG

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/bluetooth-speaker.git
    cd bluetooth-speaker
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

## 📂 Project Structure

```
src/
├── components/      # UI Components (Navbar, Products, Story, etc.)
├── data/            # Shared data files (products.js, testimonials.js)
├── App.jsx          # Main application layout and routing
├── main.jsx         # Entry point
└── index.css        # Tailwind and global styles
public/              # Static assets (images, videos)
```

## ✨ Credits

Designed and developed with a focus on premium aesthetics and modern web performance.

📺 **Subscribe on YouTube:** [CodeMinds](https://www.youtube.com/@CodeMinds18)

Prompts Used:
For landing page: 
**ACT AS:** 
A world-class Creative Developer (Awwwards-level) specializing in React.js, Framer Motion, and 3D web interactions. **THE TASK:** Build a high-end "Scrollytelling" landing page for a fictional speaker brand called "CodeMinds". The core mechanic is a scroll-linked animation that plays an image sequence of headphones "exploding" (disassembling) as the user scrolls down. 
**TECH STACK:** - Framework: React.js 14 (App Router) - Styling: Tailwind CSS - Animation: Framer Motion - Rendering: HTML5 Canvas (for performance) 
**VISUAL DIRECTION & COLOR:** - **Seamless Blending:** The background of the website MUST match the background color of the image sequence exactly so the image edges are invisible. - **Color Palette:** Pure Dark deep green rippling silk surface. Use `#050505` (or eye-drop the image background) as the page background. Text should be `text-white/90` for headings and `text-white/60` for body. - **Typography:** Inter or San Francisco. Clean, tracking-tight, minimalist. **IMPLEMENTATION DETAILS:** 1. **The "Sticky" Canvas:** - Create a component called `SpeakerScroll.jsx`. - It should have a container with `h-[400vh]` (4x viewport height) to allow for a long scroll duration. - Inside, place a `<canvas>` element that is `sticky`, `top-0`, `h-screen`, and `w-full`. - Centered perfectly. 2. **The Scroll Logic:** - Load a sequence of 120 images from `ezgif-split`. Naming convention: `frame_[i]_delay-0.04s.webp`. - Use `useScroll` from Framer Motion to map the user's scroll progress (000 to 001) to the image frame index (000 to 191). - Draw the current frame to the canvas on every scroll tick. - Ensure smooth interpolation so it doesn't stutter. 3. **Text Overlays (The Story):** - Overlay text sections that fade in/out as the headphones explode. - **0% Scroll:** "CodeMinds. Pure Sound." (Centered Title) - **30% Scroll:** "Precision Engineering." (Left aligned) -> *Speaker start expanding.* - **60% Scroll:** "Titanium Drivers." (Right aligned) -> *Speakers fully exploded showing internals.* - **90% Scroll:** "Hear Everything." (Centered CTA) -> *Speakers reassemble.* 4. **Polish:** - Add a loading state (spinner) while the images pre-load to prevent flickering. - Ensure the canvas scales correctly on mobile (contain fit). **OUTPUT:** Generate the full code for `page.jsx`, `SpeakerScroll.jsx`, and `globals.css`. Use nano banana to generate UI components if needed


**Navbar**: Create a navbar without bg, Navbar should be fixed also and opposite side of the product name in navbar there will be three links products contact and Story 

**Product Page**: Now create compontent called products there will be multiple product create in like advanced website featuring his products in there there will be 12 to 15 products of speaker with different style. This product file should be open when we click on navbar link products use ‘react-router-dom’
**Same for other two Pages**

**For Assets:-**
**In whisk:**
Exploded technical diagram view of the same matte black bluetooth speaker, every component precisely separated and floating in perfect alignment, suspended in mid-air against a deep green rippling silk surface studio background. Visible internal structure including copper wiring, drivers, magnets, circuit boards, padding layers, and metal frame. Hyper-realistic product visualization, ultra-sharp focus, studio rim lighting identical to the hero shot, soft highlights tracing each component, controlled reflections on matte and metal surfaces. Cinematic lighting, high contrast, luxury engineering aesthetic, no labels, no annotations, no text. Photorealistic, ultra-high resolution, Apple-style industrial design render, dramatic and clean.

**In Flow:** Smoothly transition from the assembled product to the exploded view, slow motion
