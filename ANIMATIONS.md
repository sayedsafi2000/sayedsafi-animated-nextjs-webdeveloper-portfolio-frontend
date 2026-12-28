# Motion

The site has one idea: Safi stands at the podium, and the boards behind slide on their rails, as in a lecture hall. Everything that moves is a board, a screen or a strip on one of those rails.

## What moves

| Where | What happens | File |
| --- | --- | --- |
| Home, top | The rail of project screens runs behind the photo while the page scrolls | `components/motion/HomeMotion.tsx` |
| Home, selected projects | Each project board slides across the one before it | `components/motion/HomeMotion.tsx` |
| Home and About, timeline | The strips draw from left to right | `components/motion/TimelineStrips.tsx` |
| Projects | The rows slide to their stops, one from the right and the next from the left | `components/motion/WallMotion.tsx` |
| Project page | The phone screen scrolls inside its frame | `components/motion/ProjectMotion.tsx` |
| Project page and Services | Screens slide to their stops. Mark any element with `data-slide` | `components/motion/SlideMotion.tsx` |

Buttons, the menu and other small reactions are plain CSS and stay under 300 ms.

## Rules

- Text and pictures are visible without JavaScript. Motion only changes where something stands, never whether it can be seen.
- Nothing loops.
- The two long scenes on the home page run only in wide windows. Phones and tablets get short movements and no held sections.
- With "reduce motion" switched on, the animation code is not even loaded.
- When the code cannot be loaded, the page stays whole. The home page then gets `still` on `<html>`, which brings back the plain layout with every project in view.
- Every component uses `useGSAP` with `gsap.matchMedia()` and removes only its own ScrollTriggers. Never call `ScrollTrigger.getAll().forEach((t) => t.kill())`.
- `components/motion/LoadMotion.tsx` loads the code after the page: when the browser is idle on computers, at the first touch or scroll on phones.
