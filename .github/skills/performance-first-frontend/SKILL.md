---
name: performance-first-frontend
description: Build accessible, responsive frontend interactions that stay smooth on low-capacity devices.
---

# Performance-first frontend

Use this skill alongside a visual/design skill when implementing Folio frontend work.

- Prefer semantic HTML, React state only for real interactions, and CSS transitions for small motion.
- Avoid canvas, continuous animation loops, large image sequences, sprite sheets, and per-frame React updates unless the feature truly requires them.
- Respect `prefers-reduced-motion`; keep keyboard focus visible and controls labeled.
- Keep layouts responsive and interactions usable with touch, keyboard, and screen readers.
- Reuse installed packages and local project data; do not add dependencies or backend behavior.
- Check the production build and TypeScript before considering the work complete.
