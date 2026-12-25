# Arabic Personal Portfolio

A responsive Arabic personal portfolio website built with HTML, Tailwind CSS v4, and JavaScript. This project explores Arabic web design, responsive layouts, customizable themes, and modular frontend development.

## Live Demo

https://mennat-alah.github.io/Arabic-portofolio/

## Overview

This project is my first Arabic website and my first experience using Tailwind CSS. Since I was previously accustomed to Bootstrap's grid system, building this portfolio gave me an opportunity to explore Tailwind's utility-first approach and responsive grid classes.

The website also features dark and light themes, customizable colors and fonts, an interactive projects section, and separate JavaScript modules to keep the code organized.

## Features

- **Arabic interface:** An Arabic-language portfolio with right-to-left content.
- **Responsive design:** Layouts that adapt to different screen sizes using Tailwind CSS.
- **Dark and light modes:** Switch between two visual themes.
- **Customizable appearance:** Change the website's colors and font family through a settings panel.
- **Multiple font options:** Choose between Alexandria, Cairo, and Tajawal.
- **Dynamic projects section:** Render project cards from JavaScript data and filter them by category.
- **Modular JavaScript:** Separate files for individual features, making the code easier to maintain.
- **Interactive navigation:** Smooth scrolling and active navigation links.
- **Animations and visual effects:** Hover effects, animated elements, and a loading screen.
- **Back-to-top button:** Quickly return to the top of the page.
- **Contact form validation:** Validate required fields and display user feedback.
- **Saved preferences:** Use localStorage to preserve selected font and color preferences.

## Technologies Used

- HTML5
- Tailwind CSS v4
- JavaScript (ES Modules)
- jQuery
- Flowbite
- Preline UI
- Font Awesome
- Google Fonts
- localStorage

## Project Structure

```text
project/
├── index.html
├── assets/
│   ├── css/
│   ├── js/
│   │   ├── index.js
│   │   ├── projects.js
│   │   ├── form.js
│   │   ├── navigationLinks.js
│   │   ├── loader.js
│   │   ├── scrolTop.js
│   │   ├── animation.js
│   │   ├── theme.js
│   │   ├── sidebar.js
│   │   └── settings.js
│   └── imgs/
└── README.md
```
## Getting Started

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Open the project folder in Visual Studio Code.

3. Run `index.html` using the Live Server extension, or use the local server setup configured for your project.

4. Explore the portfolio and try the theme toggle, appearance settings, and project filters.

## What I Learned

This project helped me practice:

- Using Tailwind CSS utility classes for the first time.
- Moving from Bootstrap's grid system to CSS Grid utilities in Tailwind.
- Building my first Arabic website and working with right-to-left layouts.
- Implementing dark and light themes.
- Managing colors and typography through reusable design variables.
- Separating JavaScript functionality into focused modules.
- Rendering and filtering content dynamically.
- Adding interactive UI elements and form validation.
- Using localStorage to save user preferences.

## Future Improvements

- Improve accessibility and keyboard navigation.
- Refine responsiveness and cross-browser behavior.
- Improve theme initialization so the selected theme is restored consistently after refreshing the page.
- Continue refining the user experience and visual details.

## Acknowledgment

This project represents an opportunity to learn new tools, explore Arabic web design, and improve my frontend development skills through practical implementation.

---

Built as a frontend learning project.
