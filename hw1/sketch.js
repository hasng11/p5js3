function setup() {
  createCanvas(600, 600);
  background('#0BC904');
  
  
  fill('#CFA636');
  square(0, 0, 500);
  
  fill('#0BC904');
  square(0, 0, 400);
  
  fill('#F6F6F6');
  square(470, 470, 70);
  fill('#F6F6F6');
  square(470, 0, 70);
  fill('#F6F6F6');
  square(0, 470, 70);
  
  quad(0, 0, 70, 0, 70, 70, 0, 70);
  line(35, 0, 70, 35);
  line(0, 35, 35, 70);
  line(35, 70, 70, 35);
  
  
  line(35, 0, 70, 35);
  line(0, 35, 35, 70);
  line(35, 70, 70, 35);
  
  
  fill('#CFA636');
  circle(250, 250, 160);
  

  fill('#050099');
  triangle(175, 100, 250, 240, 70, 240);
  fill('#B4FFFF');
  triangle(175, 120, 230, 230, 90, 230);
  fill('#1266FF');
  triangle(175, 140, 210, 220, 110, 220);
  
  fill('#050099');
  triangle(290, 120, 330, 210, 260, 210);
  fill('#B4FFFF');
  triangle(290, 140, 320, 200, 270, 200);
  fill('#1266FF');
  triangle(290, 160, 310, 195, 280, 195);
  
  fill('#050099');
  rect(160, 260, 200, 100);
  fill('#B4FFFF');
  rect(170, 270, 180, 80);
  fill('#1266FF');
  rect(180, 280, 160, 60);
  
  fill('#FF0000');
  strokeWeight(1);
  triangle(420, 160, 460, 200, 370, 200);
  fill('#050099');
  circle(490, 180, 50);
  fill('#B4FFFF');
  circle(490, 180, 30);
  fill('#1266FF');
  circle(490, 180, 10);
  
  fill('#050099');
  rect(520, 100, 50, 200);
  fill('#B4FFFF');
  rect(525, 115, 40, 180);
  fill('#1266FF');
  rect(530, 120, 30, 170);
  
  fill('#050099');
  circle(490, 350, 100);
  fill('#B4FFFF');
  circle(490, 350, 80);
  fill('#1266FF');
  circle(490, 350, 60);
  
  stroke('#FF0000');
  strokeWeight(8);
  line(0, 300, 300, 0);
  line(180, 600, 600, 180);
  line(10, 270, 30, 300);
  line(50, 220, 80, 260);
  line(180, 80, 230, 110);
  line(230, 30, 280, 70);
  
  
  line(180, 560, 220, 595);
  line(300, 440, 340, 480);
  line(370, 360, 420, 410);
  line(500, 230, 550, 290);
  
  
  stroke('#3736FF');
  strokeWeight(11);
  line(50, 400, 350, 100);
  line(30, 580, 90, 430);
  line(90, 430, 50, 400);
  
  line(100, 100, 180, 520);
  line(180, 520, 570, 500);
  
  let saveBtn = createButton('저장하기');
  saveBtn.position(10, 10);
  saveBtn.mousePressed(() => {
    saveCanvas('myArt', 'png');  // myArt.png로 저장
  });
  
}


