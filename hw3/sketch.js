let x = 0;
let y = 0;
let hairColor = 0;
let eyeMove = 0;
let eyeDirection = 1;
let eyeSpeed = 0.5;  
let mouthSize = 30;  
let mouthGrow = true;  

function setup() {
  createCanvas(600, 400);
  noStroke();
}

function draw() {
  background(255);

  
  eyeMove += eyeDirection * eyeSpeed;
  if (eyeMove > 5 || eyeMove < -5) {
    eyeDirection *= -1;
  }


  if (mouthGrow) {
    mouthSize += 0.5;
    if (mouthSize > 50) mouthGrow = false;
  } else {
    mouthSize -= 0.5;
    if (mouthSize < 30) mouthGrow = true;
  }
  
  translate(x, y); //4.11. Transform(P5.js for Visual Portfolio)

  fill(255, 220, 180);
  ellipse(300, 200, 185, 220);

  
  fill(255);
  ellipse(265, 190, 40, 25);
  ellipse(335, 190, 40, 25);

  
  fill(0);
  ellipse(265 + eyeMove, 190, 13, 13);
  ellipse(335 + eyeMove, 190, 13, 13);

  
  fill(220, 180, 150);
  triangle(300, 200, 290, 230, 310, 230);

 
  fill(200, 50, 50);
  arc(300, 250, 60, mouthSize, 0, PI);

  
  fill(0);
  ellipse(280, 220, 5, 5);
  ellipse(260, 260, 5, 5);

  
  fill(255, 220, 180);
  ellipse(210, 200, 30, 40);
  ellipse(390, 200, 30, 40);

  
  fill(hairColor);
  ellipse(250, 150, 100, 35);
  ellipse(300, 160, 100, 45);
  ellipse(350, 150, 100, 35);
  ellipse(250, 120, 80, 35);
  ellipse(300, 130, 100, 45);
  ellipse(350, 120, 80, 35);
  ellipse(300, 100, 100, 45);
  ellipse(250, 135, 85, 35);
  ellipse(350, 135, 85, 35);

  
  fill(hairColor);
  quad(208, 210, 210, 130, 220, 120, 250, 170);
  quad(392, 210, 390, 130, 380, 120, 350, 170);

}


function keyPressed() {
  if (keyCode === LEFT_ARROW) x -= 10;
  else if (keyCode === RIGHT_ARROW) x += 10;
  else if (keyCode === UP_ARROW) y -= 10;
  else if (keyCode === DOWN_ARROW) y += 10;
  else if (key === 's' || key === 'S') {
    saveGif('과제3_움직임부여_20242797_정하성', 9);
  }
}

function mousePressed() {
  hairColor = color(random(255), random(255), random(255));
}
