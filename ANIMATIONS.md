# Motion

The site has one idea: everything is a check. The first check is the shirt in the photo of Safi, and every project lies on a cloth in the colours of its own design. So everything that moves is woven: threads run down, threads run across, and screens pass through like shuttles.

## What moves

| Where | What happens | File |
| --- | --- | --- |
| Every page, top | The cloth in the first window is woven once when the page opens. On phones only the cloth behind Safi does that. This is plain CSS | `components/Cloth.module.css` |
| Home, top | Four project screens pass behind the photo while the page scrolls. Each leaves its own threads in the shirt | `Loom` in `components/motion/HomeMotion.tsx` |
| Home, selected projects | The cloth of the next project is woven over the last one, ribbon by ribbon, and its screens slide in. The words change in one go, so they are whole wherever the visitor stops | `ProjectScene` in `components/motion/HomeMotion.tsx` |
| Any page: rows and columns | The line beside a row or a column is drawn like a thread. Mark it with `data-thread="left"`, `right`, `down` or `up` | `components/motion/Weaving.tsx` |
| Any page: cloth further down | It is woven while it comes into view. Mark the element around it with `data-weave` | `components/motion/Weaving.tsx` |
| Any page: screens | They slide to their place. Mark them with `data-slide="8"`: the distance in hundredths of the window width, with a minus sign from the left | `components/motion/Weaving.tsx` |
| Project page | The phone screen scrolls a little inside its frame | `components/motion/ProjectMotion.tsx` |
| Projects, filter | The projects move to their new places | `components/projects/Quilt.tsx` |

Buttons, the menu and other small reactions are plain CSS and stay under 300 ms. The change between light and dark unrolls like a cloth.

## Rules

- Text and pictures are visible without JavaScript. Motion changes where a cloth or a screen stands, never whether words can be read.
- Nothing loops.
- The two long scenes on the home page run only in wide windows. Phones and tablets get short movements and no held sections.
- With "reduce motion" switched on, the animation code is not even loaded.
- When the code cannot be loaded, the page stays whole. The home page then gets `still` on `<html>`, which brings back the plain layout with every project in view.
- Every component uses `useGSAP` with `gsap.matchMedia()` and removes only its own ScrollTriggers. Never call `ScrollTrigger.getAll().forEach((t) => t.kill())`.
- `components/motion/LoadMotion.tsx` loads the code after the page: when the browser is idle on computers, at the first touch or scroll on phones.
