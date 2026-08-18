# Project Context & History (gemini.md)

## Genesis
The project began as an initiative by Praful Rahate to build a comprehensive consulting agency website. The initial goal was to mirror the structure and content depth of a reference site (`sagartech.co.in`) while injecting a modern, premium, dark-themed aesthetic.

## Phase 1: Rapid Prototyping & "Vibe-Coding"
- **Mega Menu & Routing**: Built a robust mega-menu system covering 25+ services.
- **Dynamic Services**: Shifted from hardcoded HTML pages to a data-driven approach (`services-data.js` + `service.html`) to handle scale.
- **Horizontal Scroll**: Implemented GSAP ScrollTrigger for a sticky, horizontally scrolling services showcase on the homepage.
- **Asset Generation**: Used AI tools to generate custom 3D illustration assets for the primary service panels.

## Phase 2: Structural Refinement & Overlap Fixes
- Addressed significant layout overlapping issues caused by conflicting `position: sticky`, `fixed`, and GSAP's pin-spacing mechanics.
- The hero mask animation was refactored to prevent it from permanently blocking pointer events and overlapping content below.

## Phase 3: Transition to Specification-Based Development (Current Phase)
- **The Pivot**: Recognizing that the AI-generated aesthetic (heavy glowing, complex 3D, unstructured spacing) was becoming overwhelming, the project pivoted toward a more human-like, structured, and professional design language.
- **Documentation**: Introduced `BRD.md`, `specs.md`, and `task.md` to guide development systematically rather than relying purely on prompt-based generation.
- **Focus**: Improving typography, enforcing grids, reducing visual noise, and highlighting real-world case studies (Ritepack, Millenium Varun) to build trust.
