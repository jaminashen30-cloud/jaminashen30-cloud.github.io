function drawRacer(x,y){
  rect(x,y,32,12);
  circle(x+8,y+12,10);
}
function setup(){
  creatCanvas(300,200);
  drawRacer(40,50);
  drawRacer(100,100);
}

function draw() {
  background(90,450,300);
  line(finishX, 0, finishX, height);
  for (let i = 0; i < racerXs.length; i++) {
    let y = startY + yStep * i;
    if (racerXs[i] < finishX) {
      racerXs[i] += random(1, 3);
    }else{
        racerXs=[30, 60, 30, 30];
    }
    circle(racerXs[i], y, 24);
    fill("yellow");
  }
}