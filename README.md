# StoryMotion Template

A premium, production-ready HTML/CSS/JS portfolio website template crafted for a solo freelance explainer video animator.

## Features

- **Semantic HTML5 & Modern CSS:** Built without any heavy frameworks. Just pure, clean HTML, modern CSS (with CSS variables), and vanilla JavaScript.
- **Dark/Light Mode:** Full dark mode support using CSS variables with system preference detection and `localStorage` persistence.
- **RTL Support:** Right-to-Left language support built-in with logical CSS properties and a dedicated toggle.
- **Cinematic Aesthetic:** Deliberate use of negative space, custom `Fraunces` typography, and smooth micro-animations.
- **Expandable Case Studies:** Portfolio items expand seamlessly via an accordion/modal pattern without requiring extra page loads.
- **Client-Side Form Validation:** The contact form is fully equipped with client-side validation logic.

## File Structure

```text
storymotion/
├── index.html            # Main Home Page
├── home2.html            # Alternative Home Layout
├── work.html             # Portfolio / Selected Work
├── process.html          # Script-to-Delivery Workflow
├── about.html            # Personal Story & Background
├── blog.html             # Blog Index Page
├── blog-single.html      # Individual Blog Post Template
├── contact.html          # Contact / Reach Me Page
├── 404.html              # Custom Animation-Themed Error Page
├── coming-soon.html      # Countdown & Newsletter Form
├── assets/
│   ├── css/
│   │   ├── style.css     # Global Styles & Theme Variables
│   │   └── rtl.css       # RTL Overrides
│   ├── js/
│   │   └── main.js       # Navigation, Toggles, and Interactivity
└── README.md
```

## How to Customize

1. **Design Tokens:** Edit `assets/css/style.css`. All colors, typography, and spacing variables are neatly organized at the top inside `:root`. 
2. **Video Embeds:** Search for the `<!-- VIDEO_EMBED_URL -->` comment across HTML files to place your YouTube/Vimeo iframe embeds. Make sure to retain the `loading="lazy"` attribute.
3. **Contact Form:** Open `contact.html` and update the `<form action="YOUR_ENDPOINT">` url (e.g., using Formspree or similar services).
4. **Newsletter Integration:** Open `coming-soon.html` and locate the `<!-- MAILCHIMP_EMBED -->` comment to insert your mailing list script.

## Fonts and Icons

- **Typography:** Served via Google Fonts API (`Fraunces` for headings, `DM Sans` for body text).
- **Icons:** Phosphor Icons are used extensively across the template (served via CDN).

## Credits
Crafted by Antigravity IDE based on the prompt requirements.
