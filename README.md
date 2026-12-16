# MathQuizer

A simple math quiz app for practicing addition, subtraction, multiplication and division.

**Live demo:** https://zero-jedynkowy.github.io/math-quizer/

## Features

- Choose the operation, number range, number of exercises and numbers per exercise
- Time limit for each exercise
- Results summary at the end

## Tech stack

- [Vue 3](https://vuejs.org/): UI framework
- [Vite 8](https://vite.dev/): dev server and build tool
- [onyks-web-ui](https://github.com/knonyks/onyks-web-ui): UI components (`onyks-*` custom elements)
- [KaTeX](https://katex.org/): rendering of math expressions
- [GitHub Actions](https://github.com/features/actions) + [GitHub Pages](https://pages.github.com/): automatic build and hosting

## Getting started

Requires Node.js 22.18+ or 24.12+.

```sh
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```