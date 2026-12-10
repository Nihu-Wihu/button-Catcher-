# Button Catcher

A p5.js and p5play collection-style arcade game where you move a catcher left and right using the arrow keys to catch falling buttons and reach 6 points before your score drops below zero.

<img width="832" height="697" alt="image" src="https://github.com/user-attachments/assets/b8e3b06d-bc72-4816-af39-a75052718b0f" />

DEMO --> https://nihu-wihu.github.io/button-Catcher-/

### Project Features
This project includes:
- **Falling Object Sprite:** Spawns at random horizontal positions (`random(30, width - 30)`) and falls at varying speeds (`random(1, 5)`).
- **Catcher Sprite:** Moves horizontally using the left and right arrow keys (`kb.pressing("left")` / `kb.pressing("right")`) and stays bounded within the canvas edges.
- **Collision Detection & Scoring:** Increases `score` by `+1` when `fallingObject` collides with `catcher`, and subtracts `-1` when a button reaches the bottom of the screen.
- **Win / Lose States:** Displays a "You Win!" screen when `score > 5` (6 points) and a "You Lose!" screen when `score < 0`, allowing the player to click anywhere to restart.
- **Custom Visual Assets:** Uses three custom images (`assets/blue.png` for the background, `assets/images.png` for the catcher, and `assets/button.png` for the falling object), resized proportionally in `setup()`.

### Extensions 
- **Multi-Screen Navigation (Home & Directions Screens):** Added interactive `Play`, `Directions`, and `Back` button sprites so players can view rules on a dedicated "How to Play" screen before starting the game.
- **UI Readability Backdrops:** Added semi-transparent rounded panels behind the title, instructions, score counter, and win/lose messages for clear text contrast.

---

## File Overview

### ← script.js
Contains the full `p5.js` / `p5play` game logic, screen state management (`screen` 0, 1, and 2), sprite setup, collision detection, and win/lose restart functions.

### ← assets
Contains the custom image files used in the game: `blue.png` (background), `images.png` (catcher sprite), and `button.png` (falling object sprite).

### ← index.html
The HTML file that sets up the webpage and loads the `p5.js` and `p5play` libraries.

### ← style.css
Contains basic styling rules for the webpage canvas.
