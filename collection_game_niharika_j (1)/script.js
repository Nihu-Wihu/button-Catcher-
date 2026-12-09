//Move the catcher with the left and right arrow keys to catch the falling objects. 

/* VARIABLES */
let catcher, fallingObject;
let backgroundImg, catcherImg, fallingObjectImg;
let playButton, directionsButton, backButton;
let score = 0;
let screen = 0;

/* PRELOAD LOADS FILES */
function preload() {
  backgroundImg = loadImage("assets/blue.png");
  catcherImg = loadImage("assets/images.png");
  fallingObjectImg = loadImage("assets/button.png");
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(400, 400);

  //Resize images proportionally
  if (backgroundImg.width > backgroundImg.height) {
    backgroundImg.resize(0, 400);
  } else {
    backgroundImg.resize(400, 0);
  }
  catcherImg.resize(95, 0);
  fallingObjectImg.resize(35, 0);

  //Create catcher and fallingObject (initialized off-screen until Play is clicked)
  catcher = new Sprite(catcherImg, -200, -200, 95, 45, "k");
  fallingObject = new Sprite(fallingObjectImg, -100, -100, 35);
  fallingObject.rotationLock = true;

  //Create three button sprites
  playButton = new Sprite(-200, -200, 120, 45, "k");
  playButton.color = color(255, 224, 130);
  playButton.textColor = color(0);
  playButton.textSize = 18;
  playButton.text = "Play";

  directionsButton = new Sprite(-200, -200, 140, 45, "k");
  directionsButton.color = color(180, 230, 255);
  directionsButton.textColor = color(0);
  directionsButton.textSize = 18;
  directionsButton.text = "Directions";

  backButton = new Sprite(-200, -200, 110, 40, "k");
  backButton.color = color(255, 200, 200);
  backButton.textColor = color(0);
  backButton.textSize = 16;
  backButton.text = "Back";

  //Call homeScreen() to draw title and buttons
  homeScreen();
}

/* DRAW LOOP REPEATS */
function draw() {
  // Screen 0: Home Screen
  if (screen === 0) {
    if (directionsButton.mouse.presses()) {
      screen = 1;
      directionsScreen();
    } else if (playButton.mouse.presses()) {
      screen = 2;
      playScreenAssets();
    }
  }

  // Screen 1: Directions Screen
  if (screen === 1) {
    if (backButton.mouse.presses()) {
      screen = 0;
      backButton.pos = { x: -200, y: -200 };
      homeScreen();
    }
  }

  // Screen 2: Play Screen (Main Game)
  if (screen === 2) {
    drawCustomBackground();

    //If fallingObject reaches bottom, move back to random position at top.
    if (fallingObject.y >= height) {
      fallingObject.y = 0;
      fallingObject.x = random(30, width - 30);
      fallingObject.vel.y = random(1, 5);
      score = score - 1;
    }

    //Move catcher
    if (kb.pressing("left")) {
      catcher.vel.x = -4;
    } else if (kb.pressing("right")) {
      catcher.vel.x = 4;
    } else {
      catcher.vel.x = 0;
    }

    //Stop catcher at edges of screen.
    if (catcher.x < 50) {
      catcher.x = 50;
    } else if (catcher.x > 350) {
      catcher.x = 350;
    }

    //If fallingObject collides with catcher, move back to random position at top.
    if (fallingObject.collides(catcher)) {
      fallingObject.y = 0;
      fallingObject.x = random(30, width - 30);
      fallingObject.vel.y = random(1, 5);
      fallingObject.direction = "down";
      score = score + 1;
    }

    //Draw transparent box behind score
    noStroke();
    fill(255, 255, 255, 200);
    rect(6, 8, 125, 32, 10);

    //Draw the score to screen in black
    fill(0);
    textAlign(LEFT);
    textStyle(BOLD);
    textSize(20);
    text("Score = " + score, 14, 31);
    textStyle(NORMAL);

    //Check for win or lose state
    if (score > 5) {
      youWin();
    } else if (score < 0) {
      youLose();
    }
  }
}

/* SCREEN & HELPER FUNCTIONS */
function drawCustomBackground() {
  background(224, 224, 224);
  push();
  imageMode(CENTER);
  image(backgroundImg, width / 2, height / 2);
  pop();
}

function homeScreen() {
  drawCustomBackground();

  //Transparent rounded backdrop behind title
  push();
  rectMode(CENTER);
  noStroke();
  fill(255, 255, 255, 200);
  rect(width / 2, 110, 290, 58, 15);
  pop();

  //Draw title in black
  fill(0);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(32);
  text("Button Catcher", width / 2, 120);
  textStyle(NORMAL);

  //Position Play and Directions buttons on screen
  playButton.pos = { x: width / 2, y: 210 };
  directionsButton.pos = { x: width / 2, y: 275 };
}

function directionsScreen() {
  drawCustomBackground();

  //Move home screen buttons off screen
  playButton.pos = { x: -200, y: -200 };
  directionsButton.pos = { x: -200, y: -200 };

  //Transparent rounded backdrop behind directions
  push();
  rectMode(CENTER);
  noStroke();
  fill(255, 255, 255, 210);
  rect(width / 2, 175, 330, 235, 16);
  pop();

  //Add text directions for the game in black
  fill(0);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(24);
  text("How to Play", width / 2, 90);

  textStyle(NORMAL);
  textSize(16);
  text(
    "Move the catcher with the left and\nright arrow keys to catch the falling\nobjects.\n\nCatch items for +1 point.\nMissing an item subtracts -1 point.\nReach 6 points to win!",
    width / 2,
    130
  );

  //Position Back button on screen
  backButton.pos = { x: width / 2, y: 330 };
}

function playScreenAssets() {
  //Move home screen buttons off screen
  playButton.pos = { x: -200, y: -200 };
  directionsButton.pos = { x: -200, y: -200 };

  //Initialize catcher and fallingObject on screen
  score = 0;
  catcher.pos = { x: 200, y: 355 };
  fallingObject.pos = { x: 100, y: 0 };
  fallingObject.vel.y = 2;
  fallingObject.direction = "down";
}

function youWin() {
  catcher.pos = { x: -200, y: -200 };
  fallingObject.pos = { x: -100, y: -100 };
  fallingObject.vel.y = 0;

  //Transparent rounded backdrop behind Win message
  push();
  rectMode(CENTER);
  noStroke();
  fill(255, 255, 255, 215);
  rect(width / 2, height / 2 + 8, 320, 90, 16);
  pop();

  fill(0);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(24);
  text("You Win!\nClick anywhere to restart", width / 2, height / 2);
  textStyle(NORMAL);

  if (mouseIsPressed) {
    restart();
  }
}

function youLose() {
  catcher.pos = { x: -200, y: -200 };
  fallingObject.pos = { x: -100, y: -100 };
  fallingObject.vel.y = 0;

  //Transparent rounded backdrop behind Lose message
  push();
  rectMode(CENTER);
  noStroke();
  fill(255, 255, 255, 215);
  rect(width / 2, height / 2 + 8, 320, 90, 16);
  pop();

  fill(0);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(24);
  text("You Lose!\nClick anywhere to restart", width / 2, height / 2);
  textStyle(NORMAL);

  if (mouseIsPressed) {
    restart();
  }
}

function restart() {
  score = 0;
  catcher.pos = { x: 200, y: 355 };
  fallingObject.y = 0;
  fallingObject.x = random(30, width - 30);
  fallingObject.vel.y = random(1, 5);
  fallingObject.direction = "down";
}