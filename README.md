# CS Learning

▶️ **[Play it here](https://paraskevas7.github.io/cs-learning-site/)** (works on phone, tablet and computer, nothing to install)

A free website that teaches **computer science** with animated visuals, step-by-step controls, sound, and quizzes. It is plain HTML, CSS and JavaScript, with no build step and no accounts or log-in.

## What's inside

**Home (`index.html`)**: the start page, with links to the YouTube channel (CS_LEARNING), three video previews, a suggested learning path, and links to the other pages.

**Algorithms (`algorithms.html`)**
- 30 theory cards, each with the idea, the steps, and a worked example. They cover sorting, searching and primes, graphs, dynamic programming and greedy methods, and real-life uses.
- Live visuals you can play, step through, or reset: sorting (bubble, insertion, selection), binary search, breadth-first and depth-first search on a maze, and graph examples for Bellman-Ford, Floyd-Warshall, Kruskal, Prim, topological sort, Kosaraju and PageRank.
- Five quizzes of three questions each.

**Data structures (`data-structures.html`)**
- Live stack and queue visuals: push, pop, enqueue, dequeue and clear.
- 8 theory cards: stack, queue, linked list, hash table, heap, binary search tree, trie and union-find.
- One quiz of three questions.

**Projects (`projects.html`)**: 15 project cards, each with a step-by-step guide that opens in a pop-up.
- 12 weekend projects in Python, from an expression calculator to a Sudoku solver.
- 3 home-automation projects: a lighting scheduler, a hallway state machine, and a home dashboard.

## Features
- Pop-ups open on the screen you are looking at, on phones and computers.
- A sound on/off button in the header.
- Quiz answers show a short explanation, and you can move through the questions with Back and Next.

## Files
- `index.html`, `algorithms.html`, `data-structures.html`, `projects.html`, `privacy.html`, `404.html`: the pages. HTML only; styles and scripts live in the folders below.
- `css/style.css`: all the styles, for every page.
- `js/common.js`: the script every page uses (copy protection and middle-button autoscroll).
- `js/home.js`, `js/algorithms.js`, `js/data-structures.js`, `js/projects.js`: each page's lessons, quizzes and visualisers.
- `fonts/`: Inter and JetBrains Mono, served from this site.
- `images/`: the three preview GIFs on the home page.
- `privacy.html`: the privacy notice. The site sets no cookies and uses no analytics; the fonts are in `fonts/` and served from this site.
- `README.md`: this file.

## Running it
Open `index.html` in a browser. The site works offline, fonts included. Only the links to YouTube need an internet connection.
