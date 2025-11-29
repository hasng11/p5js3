let ballX = 150;
let ballY = 150;
let baseBallSize = 25;
let ballSize;
let speedX = 1;
let speedY = 1.5;
let t = 0;

function setup() {
  createCanvas(300, 300);
  colorMode(HSB, 360, 100, 100);
  noStroke();
}

function draw() {
  t = millis() * 0.001;
  background(120, 30, 90);

  function changeColor(startColor) {
    let nowColor = startColor + 30 * sin(t);
    if (nowColor > 360) nowColor -= 360;
    return color(nowColor, 70, 100);
  }

  fill(changeColor(50));
  square(0, 0, 250);
  fill(changeColor(120));
  square(0, 0, 200);

  fill(changeColor(60));
  square(235, 235, 35 + 2.5 * sin(t));
  square(235, 0, 35 + 2.5 * cos(t));
  square(0, 235, 35 + 2.5 * sin(t + 1));

  fill(changeColor(50));
  quad(0, 0, 35, 0, 35, 35, 0, 35);

  stroke(changeColor(0));
  strokeWeight(1);
  line(17.5 + 2.5*sin(t), 0, 35, 17.5 + 2.5*cos(t));
  line(0, 17.5 + 2.5*cos(t), 17.5, 35 + 2.5*sin(t));
  line(17.5, 35 + 2.5*cos(t), 35 + 2.5*sin(t), 17.5);
  noStroke();

  fill(changeColor(50));
  circle(125, 125, 80 + 10*sin(t));

  fill(changeColor(220));
  triangle(87.5 + 2.5*sin(t), 50 + 2.5*cos(t), 125, 120, 35, 120);
  fill(changeColor(180));
  triangle(87.5 + 2.5*cos(t), 60 + 2.5*sin(t), 115, 115, 45, 115);
  fill(changeColor(200));
  triangle(87.5 + 2.5*sin(t), 70 + 2.5*cos(t), 105, 110, 55, 110);

  fill(changeColor(220));
  triangle(145 + 2.5*cos(t), 60 + 2.5*sin(t), 165, 105, 130, 105);
  fill(changeColor(180));
  triangle(145 + 2.5*sin(t), 70 + 2.5*cos(t), 160, 100, 135, 100);
  fill(changeColor(200));
  triangle(145 + 2.5*cos(t), 80 + 2.5*sin(t), 155, 97.5, 140, 97.5);

  fill(changeColor(220));
  rect(80 + 2.5*sin(t), 130 + 2.5*cos(t), 100 + 5*sin(t), 50 + 5*cos(t));
  fill(changeColor(180));
  rect(85 + 2.5*cos(t), 135 + 2.5*sin(t), 90 + 5*cos(t), 40 + 5*sin(t));
  fill(changeColor(200));
  rect(90 + 2.5*sin(t), 140 + 2.5*cos(t), 80 + 5*sin(t), 30 + 5*cos(t));

  fill(changeColor(0));
  triangle(210 + 2.5*cos(t), 80 + 2.5*sin(t), 230, 100, 185, 100);

  fill(changeColor(220));
  circle(245 + 2.5*sin(t), 90 + 2.5*cos(t), 25 + 2.5*sin(t));
  fill(changeColor(180));
  circle(245 + 2.5*cos(t), 90 + 2.5*sin(t), 15 + 1.5*cos(t));
  fill(changeColor(200));
  circle(245 + 2.5*sin(t), 90 + 2.5*cos(t), 5 + 1*sin(t));

  fill(changeColor(220));
  rect(260 + 2.5*sin(t), 50 + 2.5*cos(t), 25 + 2.5*sin(t), 100 + 2.5*cos(t));
  fill(changeColor(180));
  rect(262.5 + 2.5*cos(t), 57.5 + 2.5*sin(t), 20 + 2.5*cos(t), 90 + 2.5*sin(t));
  fill(changeColor(200));
  rect(265 + 2.5*sin(t), 60 + 2.5*cos(t), 15 + 2.5*sin(t), 85 + 2.5*cos(t));

  fill(changeColor(220));
  circle(245 + 2.5*cos(t), 175 + 2.5*sin(t), 50 + 5*sin(t));
  fill(changeColor(180));
  circle(245 + 2.5*sin(t), 175 + 2.5*cos(t), 40 + 2.5*cos(t));
  fill(changeColor(200));
  circle(245 + 2.5*cos(t), 175 + 2.5*sin(t), 30 + 2.5*sin(t));

  stroke(changeColor(0));
  strokeWeight(4);
  line(0, 150 + 2.5*sin(t), 150, 0 + 2.5*cos(t));
  line(90, 300 + 2.5*cos(t), 300, 90 + 2.5*sin(t));
  line(5 + 2.5*sin(t), 135, 15 + 2.5*cos(t), 150);
  line(25, 110 + 2.5*sin(t), 40 + 2.5*cos(t), 130);
  line(90 + 2.5*sin(t), 40, 115 + 2.5*cos(t), 55);
  line(115, 15 + 2.5*cos(t), 140 + 2.5*sin(t), 35);
  line(90, 280 + 2.5*cos(t), 110 + 2.5*sin(t), 297.5);
  line(150 + 2.5*sin(t), 220, 170 + 2.5*cos(t), 240);
  line(185, 180 + 2.5*cos(t), 210 + 2.5*sin(t), 205);
  line(250 + 2.5*sin(t), 115, 275 + 2.5*cos(t), 145);

  stroke(changeColor(200));
  strokeWeight(5.5);
  line(25 + 2.5*sin(t), 200 + 2.5*cos(t), 175 + 2.5*sin(t), 50 + 2.5*cos(t));
  line(15, 290 + 2.5*cos(t), 45 + 2.5*sin(t), 215 + 2.5*cos(t));
  line(45 + 2.5*sin(t), 215 + 2.5*cos(t), 25 + 2.5*sin(t), 200 + 2.5*cos(t));
  line(50, 50 + 2.5*sin(t), 90 + 2.5*cos(t), 260 + 2.5*sin(t));
  line(90 + 2.5*cos(t), 260 + 2.5*sin(t), 285 + 2.5*sin(t), 250 + 2.5*cos(t));
  noStroke();

  ballX += speedX;
  ballY += speedY;
  if (ballX > width - ballSize/2 || ballX < ballSize/2) speedX *= -1;
  if (ballY > height - ballSize/2 || ballY < ballSize/2) speedY *= -1;

  ballSize = baseBallSize + 5 * sin(t*5);
  fill(0, 0, 100);
  stroke(0, 90, 90);
  strokeWeight(2);
  ellipse(ballX, ballY, ballSize);

  stroke(0, 0, 0);
  strokeWeight(1);
  line(ballX - ballSize/4, ballY - ballSize/4, ballX - ballSize/4, ballY + ballSize/4);
  line(ballX + ballSize/4, ballY - ballSize/4, ballX + ballSize/4, ballY + ballSize/4);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('과제4_화공_20242797_정하성', 8, 3);
  }
}
