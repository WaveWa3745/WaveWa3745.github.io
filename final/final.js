const colorList = ['blue', 'red', 'yellow', 'rgb(200,56,200)']
const boids = []
const boids2 = []

const NumBoids = 120

let timer = 15
const startingTime = 15;

const startingItems = 20;

let numbersPressed = 0;

//setting game states
let gameStarted = false;
let gameOver = false;
let gameWon = false;

let gameStartM = 0;

//start game screen --- OLD
// function startGame(){
//   if (!gameStarted){
//     gameStarted = true;
//     gameStartM = millis ();
//   }
// }

//loose game screeb
function endGameFail(){
  if (timer <= 0 && numItems > 0){
    background('rgb(234,83,83)');

    fill("white");
    textAlign (CENTER, CENTER);
    text ("Too slow, try again", width / 2, height / 2);
   
    return;
  }
}

//win game screen
function endGameWin(){
  if (numItems <= 0){
    background('rgb(91,187,91)');
    
    fill("white");
    textAlign (CENTER, CENTER);
    textSize(50);
    text ("YAYAY, click here to submit number", width / 2, height / 2);
    return;
  }
}

//Setting up the main boids
function setup() {
  const canvas = createCanvas(1000, 600);
  canvas.parent('gameCanvas');
  
  //turn back to 60
  frameRate(60);
  noStroke();
  
 //golbally calling item boids
  createItems();
  
  ellipseMode(CENTER);
  
  //Loop for colorful boids
  for(let i = 0; i < NumBoids; i++){
    const initialX = random(0, width); 
    const initialY = random(0, height);
    const radius = (140);
    const color = random(colorList);
    boids.push(new Boid(initialX, initialY, radius, color))
  }
}


//gobal draw
function draw() {
  
  background('black');
  
  //start the game at click
  if (!gameStarted){
    background('black');

    fill ("white");
    textAlign (CENTER, CENTER);
    textSize (50);
    text ("Click here to enter phone number", width / 2, height / 2);
    return;
  }
  //calling the timer
  timeLeft();
  
  //ending game if loss
  if (timer <= 0 && numItems > 0) {
    endGameFail();
    return;
  } 

  //win
  if (gameWon || numbersPressed >= 10){
    gameWon = true;
    endGameWin();
    return;
  }
  
  // //ending game if win
  // if (numItems <=0){
  //   endGameWin();
  //   return;
  // }

  
  //item boids
  for (let i = 0; i < boids2.length; i++){
      boids2[i].draw();
      boids2[i].move();

    }

  //covering boids 
  for(let i = 0; i < boids.length; i++){
    boids[i].draw();
    boids[i].move();
    boids[i].notice();
  }

  //win
  // if (document.getElementById('phoneNumber').value.length >= 10){
  //   gameWon = true;
  //   endGameWin();
  //   return;
  // }
    
  //timer
  fill("white");
  rect (10, 10, 85, 60);

  fill ("black");
  textAlign (LEFT, BASELINE);
  textSize (16);

  text ('Time Left', 19, 25)
    //time left
    textSize(30);
    text(timer, 35, 57);
}

function timeLeft(){
  //timer 
  if (millis() - gameStartM >= 1000 && timer > 0){
    timer--;
    gameStartM = millis();
  }
}

//Item boids
let numItems = startingItems;

function createItems(){
  //boid 2 loop
  for (let i = 0; i < startingItems; i++){
    const startX = random(25, width - 25);
    const startY = random(25, height - 25);
    const radius2 = 80;
    const itemColor = "white";

    //do numbers 0-9
    const number = i % 10;

    boids2.push(
      new Boid2(startX, startY, radius2, itemColor, number)
    );
  }
}
  
//reset game
function resetGame(){
  boids.length = 0;
  boids2.length = 0;
  numbersPressed = 0;

  timer = startingTime;
  
  gameStarted = false;
  gameOver = false;
  gameWon = false; 

  numItems = startingItems;
  timer = startingTime;

  gameStartM = 0;

  //clear phone 
  document.getElementById('phoneNumber').value = '';

  //remake number boids
  createItems();

  //remake covers
  for (let i = 0; i < NumBoids; i++){
    const initialX = random(0, width);
    const initialY = random(0, height);

    const radius = 140;
    const boidColor = random(colorList);

    boids.push(
      new Boid (initialX, initialY, radius, boidColor)
    );
  }
}

  //new boids for items
  class Boid2 {
    constructor (startX, startY, radius2, itemColor, number){
      this.startX = startX;
      this.startY = startY;
      this.radius2 = radius2;
      this.itemColor = itemColor;
      this.number = number;
      
      this.dstartX = 1 * random(-1, 1);
      this.dstartY = 1 * random(-1, 1);
    }
    
    //drawing the items
    draw () {
      push();

      //draw circle
      fill(this.itemColor);
      circle (this.startX, this.startY,   this.radius2);
      
      //numbers in circles
      fill('black');
      textAlign (CENTER, CENTER);
      textSize (35);
      text(this.number, this.startX, this.startY);

      
      if (this.startX - this.radius2 <= 0){
        circle(this.startX + width, this.startY, this.radius2);
        text(this.number, this.startX + width, this.startY);
      }
    
      if(this.startX + this.radius2 >=width){
        circle(this.startX - width, this.startY, this.radius2);
        text(this.number, this.startX - width, this.startY)
      }
    
      if(this.startY - this.radius2 <=0){
        circle(this.startX, this.startY + height, this.radius2);
        text(this.number, this.startX, this.startY + height);
      }
    
      if(this.startY + this.radius2 >=height){
        circle(this.startX, this.startY - height, this.radius2);
        text(this.number, this.startX, this.startY - height);
      }
      pop();
    }
   
    
    //getting items to move
    move(){
      this.startX += this.dstartX;
      this.startY += this.dstartY;

      //wrap
      while (this.startX < 0){
        this.startX += width;
      }

      while (this.startX >= width){
        this.startX -= width;
      }

      while (this.startY < 0){
        this.startY += height;
      }

      while (this.startY >= height){
        this.startY -= height;
      }
    }
}

//getting the items to respond 
function mousePressed(){
  //start at click
  if (!gameStarted){
    gameStarted = true;
    gameStartM = millis();
    return;
  }


  if(gameOver || gameWon) return;

  for (let i = 0; i < boids2.length; i++){
    let b = boids2[i];

    let d = dist(
      mouseX, 
      mouseY, 
      b.startX,
      b.startY
    );

    if(d < b.radius2 / 2){
      
      //add numbers to phone
      const phoneInput = document.getElementById('phoneNumber');

      phoneInput.value += b.number; 

      numItems -= 1;
      numbersPressed++;

      break;
    }
  }


  for (let i = 0; i < boids2.length; i++){
    let b = boids2[i];
    let d = dist(mouseX, mouseY, b.startX, b.startY);
  }
}

//making covering boids
class Boid {
  constructor (x, y, rad, colorList){
    this.x = x;
    this.y = y;
    this.rad = rad;
    this.colorList = colorList;
    this.noticeMouse = 100;
    
    this.dx = 1 * random(-1, 1);
    this.dy = 1 * random(-1, 1);
  }
  
  //drawing covering boids
  draw() {
    push();
    fill(this.colorList);
  
    circle(this.x, this.y, this.rad);
    
    fill(this.colorList);
    
    if (this.x - this.rad <= 0){
      circle(this.x + width, this.y, this.rad);
    }
    
    if(this.x + this.rad >=width){
      circle(this.x - width, this.y, this.rad);
    }
    
    if(this.y - this.rad <=0){
      circle(this.x, this.y + height, this.rad);
    }
    
    if(this.y + this.rad >=height){
      circle(this.x, this.y - height, this.rad);
    }
    pop();
  }
  
  //getting them to move
  move(){
    this.x += this.dx;
    this.y +=this.dy;
    
    while (this.x < 0){
      this.x += width;
    }
    while (this.x >= width){
      this.x -= width;
    }
    while (this.y < 0){
      this.y += height;
    }
    while (this.y >= height){
      this.y -=height;
    }
  }
  
  //Getting them to move around the mouse
  notice(mouse){
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const dist = Math.hypot(dx, dy);
    
    if (dist < this.noticeMouse){
      
      const change = createVector(this.x - mouseX, this.y - mouseY);
      change.setMag (0.5);
      
      if (dist < this.noticeMouse && dist > 0){
        let change = createVector(this.x - mouseX, this.y - mouseY);
        if (change.mag() === 0){
          change = p5.Vector.random2d();
        }
      }
      change.setMag(0.5);
      this.dx += change.x;
      this.dy += change.y;
      this.enforceSpeedLimit();
    }
  }
  
  enforceSpeedLimit(){
    const dir = createVector(this.dx, this.dy). limit(2.5);
    this.dx = dir.x;
    this.dy = dir.y;
  }
}

//submit button
function submitNumber(){
  //new one makes win screen submit
  if (numbersPressed >= 10){
    gameWon = true;
  }
  //old one
  // const phoneInput = document.getElementById('phoneNumber');

  // if (phoneInput.value.length >= 10){
  //   gameWon = true;
  // }
}