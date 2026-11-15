# CSS Grid Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-grid-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete runnable recreation of the five CSS Grid animation demos shown in the supplied 16.9-second video.

## Run
1. Extract the ZIP.
2. Open `index.html` in Chrome, Firefox, Safari, or Edge.
3. Watch the first four CSS animations.
4. Move your mouse over the fifth grid to see the 3D tilt interaction.

No package manager, framework, or build step is required.

## Demos
1. Ripple Effect
2. Snake Motion
3. 3D Flip
4. Bounce Grid
5. Mouse 3D Tilt

## Video-visible CSS values preserved
- Ripple: `animation: ripple 1.5s infinite`; scale 1 to 1.5; opacity 0.6 to 1.
- Snake: `animation: snake 1s infinite`; at 50%, `translateX(15px)`.
- Flip: `animation: flip 1.2s infinite`; at 50%, `rotateY(180deg)`.
- Bounce: `animation: bounce 0.8s infinite`; at 50%, `translateY(-25px)`.
- Tilt: `perspective: 500px`; transform transition `0.2s`.

The clip shows CSS snippets rather than a complete source listing. The project retains the readable declarations and adds the HTML grid structure and pointer handling needed to make all five demos runnable. The pointer-driven 3D tilt interaction is a functional reconstruction of the visible effect.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
