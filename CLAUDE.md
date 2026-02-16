# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 + Vite frontend application for a wedding invitation site, styled with Tailwind CSS v4.

## Commands

```bash
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm preview  # Preview production build
```

No linting or testing is currently configured.

## Architecture

- **src/main.js** - Vue app entry point, mounts to `#app`
- **src/App.vue** - Root component
- **src/style.css** - Tailwind imports + custom theme variables (colors, fonts)
- **vite.config.js** - Vite with Vue and Tailwind plugins

## Custom Theme

The design uses a cream/sage/gold color palette with elegant typography:
- Fonts: Great Vibes (script), Cormorant Garamond (heading), Merriweather (body)
- CSS custom properties defined in `src/style.css` under `@theme`

## Notes

- Uses pnpm as package manager
- Vite 8.0.0-beta (beta version)
- Vue 3 with `<script setup>` syntax
