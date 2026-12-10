# Numeracy and Mathematics: topic practice

Question and worksheet generators for every organiser in the **Quantity, Numbers and the Algebraic Properties of Number** strand of the draft Technical Framework for Numeracy and Mathematics (June 2026), at Early, First and Second Level.

Each topic has unlimited questions with answer checking and worked answers, printable worksheets (10, 20 or 30 questions) with an answer key, a timed quiz, presentation mode for the board and scores saved in the browser. The layout follows the Topic practice tool on the Chemistry site.

## Layout

- `index.html`: hub page for the three levels
- `early/`, `first/`, `second/`: one page per level; `gens.js` holds that level's generators and topic list
- `shared/kit.js`: number helpers and the SVG pictures (ten frames, number lines, arrays, base ten blocks, fraction bars, part-whole and bar models)
- `shared/app.js`, `shared/app.css`: the topic practice shell
- `shared/support.js`: read aloud and support options, copied from the Chemistry site

## Adding a topic

Call `def(id, title, description, controls, make, bigIdea)` in a level's `gens.js`, then add the id to `UNITS`. `make(o)` returns `{q, display, steps, ans}`, where `ans` is `{num}`, `{list}`, `{text: [...]}` or `{choices, correct}`.

To publish, turn on GitHub Pages for the `main` branch in Settings, Pages.
