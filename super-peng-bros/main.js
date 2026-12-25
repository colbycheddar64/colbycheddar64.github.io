// Get canvas and context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
ctx.canvas.width  = window.innerWidth;
ctx.canvas.height = window.innerWidth * 9/16;
if (ctx.canvas.height > window.innerHeight){
    ctx.canvas.height = window.innerHeight;
    ctx.canvas.width  = window.innerHeight *16/9;
ctx.canvas.left = (window.innerWidth - ctx.canvas.width ) / 2;
}
const penguin = new Image();
penguin.src = ("img/penguin.png");
const ice_block = new Image();
ice_block.src = ("img/ice.bmp");
const end_goal = new Image();
end_goal.src = ("img/goal.bmp");
const bounce_block = new Image();
bounce_block.src = ("img/bounce.bmp");
const semi_block = new Image();
semi_block.src = ("img/semi_solid.bmp");
const bumper = new Image();
bumper.src = ("img/bumper.bmp");
const left_btn = new Image();
left_btn.src = ("img/left.bmp");
const right_btn = new Image();
right_btn.src = ("img/right.bmp");
const jump_btn = new Image();
jump_btn.src = ("img/jump.bmp");
const coin = new Image();
coin.src = ("img/coin.bmp");
penguin.onload = function() {
            ctx.drawImage(penguin, 50, 50, 50, 50); // Draw at position (50, 50)
        };
        penguin.onerror = function() {
            console.error('Failed to load image.');
        };
ice_block.onerror = function() {
    console.error('Failed to load ice image.');
};
// Animation example
let prevTime = performance.now();
const block_width = canvas.width / 33
let x = 0;
let y = -15 * block_width;
let vely = 0;
var Game = { };
Game.fps = 30
const term_vel = 7;
const max_acc = 5;
const jump_acc = -7;
window.setInterval(1000 / Game.fps)
let dir = 1;
let acc = 1;
let accy = 0;
let plats = [];
let walls = [];
let bumpers = [];
/*const xmlString = `
          <root>
          <platform>
            <x>-1</x>
            <y>-5</y>
            <width>9</width>
            <type>ice</type>
          </platform>
          <platform>
            <x>8</x>
            <y>-9</y>
            <width>9</width>
            <type>ice</type>
          </platform>
          <bumper>
            <x>20</x>
            <y>-15</y>
            <scroll>y</scroll>
            <length>5</length>
            <speed>3</speed>
          </bumper>
          <wall>
            <x>3</x>
            <y>-14</y>
            <height>9</height>
            <type>semi-solid</type>
          </wall>
          <start>
            <x>0</x>
            <y>-1</y>
          </start>
          <end>
            <x>0</x>
            <y>-7</y>
          </end>
      </root>`;*/

  const xmlString = `
          <root>
          <start>
            <x>3</x>
            <y>-1</y>
          </start>
          <platform>
            <x>0</x>
            <y>0</y>
            <width>150</width>
            <type>ice</type>
          </platform>
          <wall>
            <x>0</x>
            <y>-40</y>
            <height>40</height>
            <type>ice</type>
          </wall>
          <platform>
            <x>12</x>
            <y>-4</y>
            <width>6</width>
            <type>ice</type>
          </platform>
          <platform>
            <x>1</x>
            <y>-8</y>
            <width>5</width>
            <type>bounce</type>
          </platform>
          <platform>
            <x>6</x>
            <y>-8</y>
            <width>6</width>
            <type>ice</type>
          </platform>
          <platform>
            <x>6</x>
            <y>-16</y>
            <width>10</width>
            <type>ice</type>
          </platform>
          <platform>
            <x>22</x>
            <y>-15</y>
            <width>5</width>
            <type>ice</type>
          </platform>
          <wall>
            <x>24</x>
            <y>-14</y>
            <height>14</height>
            <type>ice</type>
          </wall>
          <bumper>
            <x>18</x>
            <y>-19</y>
            <scroll>x</scroll>
            <length>10</length>
            <speed>3</speed>
          </bumper>
          <platform>
            <x>24</x>
            <y>-24</y>
            <width>7</width>
            <type>ice</type>
          </platform>
          <platform>
            <x>39</x>
            <y>-24</y>
            <width>7</width>
            <type>ice</type>
          </platform>
          <wall>
            <x>39</x>
            <y>-9</y>
            <height>9</height>
            <type>ice</type>
          </wall>
          <bumper>
            <x>33</x>
            <y>-5</y>
          </bumper>
          <platform>
            <x>38</x>
            <y>-10</y>
            <width>3</width>
            <type>ice</type>
          </platform>
          <wall>
            <x>49</x>
            <y>-40</y>
            <height>32</height>
            <type>ice</type>
          </wall>
          <platform>
            <x>50</x>
            <y>-4</y>
            <width>8</width>
            <type>bounce</type>
          </platform>
          <bumper>
            <x>50</x>
            <y>-11</y>
            <scroll>x</scroll>
            <length>10</length>
            <speed>3</speed>
          </bumper>
          <platform>
            <x>55</x>
            <y>-14</y>
            <width>12</width>
            <type>ice</type>
          </platform>
          <wall>
            <x>67</x>
            <y>-40</y>
            <height>40</height>
            <type>ice</type>
          </wall>
          <end>
            <x>65</x>
            <y>-16</y>
          </end>
      </root>`;

  /*let file = new File([Blob], 'level.xml')
  const reader = new FileReader();
  let xmlString = reader.readAsText(file);

  // Parse the XML string
  const xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function () {
  if (this.readyState === 4 && this.status === 200) {
    const xmlDoc = this.responseXML; // XML DOM object
    console.log("maybe")
  }
  xhttp.open("GET", "level.xml", true); // replace with your XML file path
  xhttp.send();
  */
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, "text/xml");
  const start_xml = xmlDoc.getElementsByTagName("start");
  const end_xml = xmlDoc.getElementsByTagName("end");
  const plats_xml = xmlDoc.getElementsByTagName("platform");
  const bmps_xml = xmlDoc.getElementsByTagName("bumper");
  x = Number(start_xml[0].getElementsByTagName("x")[0].childNodes[0].nodeValue) * block_width;
  y = Number(start_xml[0].getElementsByTagName("y")[0].childNodes[0].nodeValue) * block_width;
  let endX = Number(end_xml[0].getElementsByTagName("x")[0].childNodes[0].nodeValue);
  let endY = Number(end_xml[0].getElementsByTagName("y")[0].childNodes[0].nodeValue);
  for (let i = 0; i < plats_xml.length; i++) {
    let NewPlat = {}
    let plat = plats_xml[i];
    NewPlat.platX = Number(plat.getElementsByTagName("x")[0].childNodes[0].nodeValue);
    NewPlat.platY = Number(plat.getElementsByTagName("y")[0].childNodes[0].nodeValue);
    NewPlat.platWidth = Number(plat.getElementsByTagName("width")[0].childNodes[0].nodeValue);
    NewPlat.type = plat.getElementsByTagName("type")[0].childNodes[0].nodeValue;
    console.log(NewPlat["platX"])
    plats.push(NewPlat)
  }
  for (let i = 0; i < bmps_xml.length; i++) {
    let NewBump = {}
    let bmpr = bmps_xml[i];
    NewBump.bX = Number(bmpr.getElementsByTagName("x")[0].childNodes[0].nodeValue);
    NewBump.orX = Number(bmpr.getElementsByTagName("x")[0].childNodes[0].nodeValue);
    NewBump.bY = Number(bmpr.getElementsByTagName("y")[0].childNodes[0].nodeValue);
    NewBump.orY = Number(bmpr.getElementsByTagName("y")[0].childNodes[0].nodeValue);
    NewBump.scdir = 1
    if (bmpr.getElementsByTagName("scroll").length > 0){
      NewBump.scType = bmpr.getElementsByTagName("scroll")[0].childNodes[0].nodeValue;
      NewBump.scSpeed = Number(bmpr.getElementsByTagName("speed")[0].childNodes[0].nodeValue);
      NewBump.scLength = Number(bmpr.getElementsByTagName("length")[0].childNodes[0].nodeValue);
    }
    bumpers.push(NewBump)
  }

  const walls_xml = xmlDoc.getElementsByTagName("wall");
  for (let i = 0; i < walls_xml.length; i++) {
    let NewWall = {}
    let wall = walls_xml[i];
    NewWall.wallX = Number(wall.getElementsByTagName("x")[0].childNodes[0].nodeValue);
    NewWall.wallY = Number(wall.getElementsByTagName("y")[0].childNodes[0].nodeValue);
    NewWall.wallHeight = Number(wall.getElementsByTagName("height")[0].childNodes[0].nodeValue);
    NewWall.type = wall.getElementsByTagName("type")[0].childNodes[0].nodeValue;
    walls.push(NewWall)
  }

//plats[0] = {platX: -1, platY: -5, platWidth: 9, type: "ice"}
//plats[1] = {platX: 25, platY: -5, platWidth: 9, type: "ice"}
//plats[2] = {platX: -1, platY: -15, platWidth: 9, type: "ice"}
//plats[3] = {platX: 25, platY: -15, platWidth: 9, type: "ice"}
function ceilCollide(){
for ( platform of plats ){
      if ((platform.type != "semi-solid") && (x >= (platform.platX * block_width) - block_width * 2) && (x <= (platform.platX * block_width) + (platform.platWidth) * block_width) && (y >= (platform.platY * block_width) + block_width / 2) && (y + accy <= (platform.platY * block_width) + block_width * 2)){
        accy = 0;
        y = (platform.platY + 2) * block_width + 1;
        }
      }
}

function wallCollide(){
for ( wall of walls ){
      if ((x + acc >= (wall.wallX * block_width) - block_width * 2)  && (x + acc <= (wall.wallX * block_width) + block_width * 1) && (y >= (wall.wallY * block_width) + block_width) && (y <= (wall.wallY * block_width) + (wall.wallHeight * block_width))){
        //acc = 0;
        acc *= -0.5;
        /*if (x <= ((wall.wallX + 1) * block_width)){
        x = (wall.wallX * block_width) + block_width

        }
        else{
          x = (wall.wallX * block_width)
        }
        */
      }
}
}
function bumperUpdate(){
for ( bmpr of bumpers ){
if (bmpr.scType == "x"){
bmpr.bX += 0.01 * bmpr.scdir * bmpr.scSpeed;
if (bmpr.bX > bmpr.orX + bmpr.scLength){
  bmpr.bX -= bmpr.orX + bmpr.scLength - bmpr.bX
  bmpr.scdir = -1;
}
if (bmpr.bX < bmpr.orX){
  bmpr.bX -= bmpr.orX - bmpr.bX
  bmpr.scdir = 1;
}
}
if (bmpr.scType == "y"){
bmpr.bY += 0.01 * bmpr.scdir * bmpr.scSpeed;
if (bmpr.bY > bmpr.orY + bmpr.scLength){
  bmpr.bY -= bmpr.orY + bmpr.scLength - bmpr.bY
  bmpr.scdir = -1;
}
if (bmpr.bY < bmpr.orY){
  bmpr.bY -= bmpr.orY - bmpr.bY
  bmpr.scdir = 1;
}
}
}
}
function bumperCollide(){
for ( bmpr of bumpers ){
      if ((x >= (bmpr.bX * block_width) - block_width * 2)  && (x <= (bmpr.bX * block_width) + block_width * 2) && (y + accy >= ((bmpr.bY + 1) * block_width)) && (y + accy <= ((bmpr.bY + 3) * block_width))){
        y = ((bmpr.bY * block_width) - block_width);
        accy = -7;
      }
}
}
function endGoalReached(){
  if ((x + block_width * 2 >= endX * block_width) && (x <= (endX + 1) * block_width) && (y >= endY * block_width - block_width) && (y <= (endY) * block_width + block_width * 2)){
    time_end = Math.floor(Date.now() / 1000);
    let params = new URLSearchParams(document.location.search);
    let name = params.get("name"); // "Jonathan"
    console.log(name)
    window.location.replace("https://colbycheddar64.github.io/peng-results?time=" + (time_end - time_start) + "&name=" + name)
  }
}
function detectOnGround(){
  if (y == 0) {
    return true;
  }
  for ( platform of plats ){
      if ((x >= (platform.platX * block_width) - block_width * 2) && (x <= (platform.platX * block_width) + (platform.platWidth) * block_width) && (y >= (platform.platY * block_width)) && (y <= (platform.platY * block_width) + block_width)){
        if (accy >= 0){
          accy = 0;
          y = (platform.platY * block_width);
          if (platform.type == "bounce"){
            accy = -12;
          }
        }
        return true;
      }
  }
  return false;
}
window.addEventListener('keydown', function(event) {
  if ((event.key == 'a')||(event.key == 'A')){
    dir = -1;
  }
  if ((event.key == 'd')||(event.key == 'D')){
    dir = 1;
  }
  if ((event.key == ' ') && (detectOnGround())) {
    accy = jump_acc;
  }
});

window.addEventListener("resize", function() {
  ctx.canvas.width = window.innerWidth;
  ctx.canvas.height = window.innerWidth * 9/14;
  if (ctx.canvas.height > window.innerHeight){
    ctx.canvas.height = window.innerHeight;
    ctx.canvas.width  = window.innerHeight *16/9;
ctx.canvas.left = (window.innerWidth - ctx.canvas.width ) / 2;
}
});
function drawIcePlatform(platX, platY, platWidth, type) {
if ((0 + x - canvas.width / 2 < ((platX + platWidth) * block_width)) && (canvas.width + x - canvas.width / 2 > (platX * block_width)) && (0 + y - canvas.height / 2 < ((platY + 1) * block_width)) && (canvas.height + y - canvas.height / 2 > (platY * block_width))){
for (let i = 0; i < platWidth; i++){
if (type == "ice"){
ctx.drawImage(ice_block, (platform.platX * block_width) + i * block_width - x + canvas.width / 2, (platform.platY * block_width) - y  + canvas.height / 2, block_width, block_width);
}
if (type == "bounce"){
ctx.drawImage(bounce_block, (platform.platX * block_width) + i * block_width - x + canvas.width / 2, (platform.platY * block_width) - y  + canvas.height / 2, block_width, block_width);
}
if (type == "semi-solid"){
ctx.drawImage(semi_block, (platform.platX * block_width) + i * block_width - x + canvas.width / 2, (platform.platY * block_width) - y  + canvas.height / 2, block_width, block_width);
}
}
}
}
function drawIceWall(wallX, wallY, wallHeight) {
if ((0 + x - canvas.width / 2 < ((wallX + 1) * block_width)) && (canvas.width + x - canvas.width / 2 > (wallX * block_width)) && (0 + y - canvas.height / 2 < ((wallY + wallHeight) * block_width)) && (canvas.height + y - canvas.height / 2 > (wallY * block_width))){
for (let i = 0; i < wallHeight; i++){
ctx.drawImage(ice_block, (wallX * block_width) - x + canvas.width / 2, (wallY * block_width) - y  + i * block_width  + canvas.height / 2, block_width, block_width);
}
}
}
function drawBumper(bX, bY) {
if ((0 + x - canvas.width / 2 < ((bX + 1) * block_width)) && (canvas.width + x - canvas.width / 2 > (bX * block_width)) && (0 + y - canvas.height / 2 < ((bY + 1) * block_width)) && (canvas.height + y - canvas.height / 2 > (bY * block_width))){
ctx.drawImage(bumper, (bX * block_width) - x + canvas.width / 2, (bY * block_width) - y + block_width + canvas.height / 2, block_width * 2, block_width * 2);
}
}
let onGround = false;
function isTouchDevice() {
    return (
        'ontouchstart' in window || // Most mobile browsers
        navigator.maxTouchPoints > 0 || // Modern browsers
        navigator.msMaxTouchPoints > 0 // Older IE/Edge
    );
}

function touchInput(e) {
    e.preventDefault();
    const touch = e.touches[0];
    console.log(touch.clientX / canvas.width)
}
if(isTouchDevice()){
canvas.addEventListener('touchstart', touchInput, false);
}
let time = 0;
const time_start = Math.floor(Date.now() / 1000);
let time_end = Math.floor(Date.now() / 1000);
function animate(tick) {
    endGoalReached();
    time += tick;
    console.log(time / 30)
    if (prevTime === null) {
      prevTime = tick;
      return;
    }
    const delta = (tick - prevTime) / 1000; // seconds
    prevTime = tick;
    if ((dir == -1) && (acc >= -max_acc) && (detectOnGround())){
    acc -= 0.1;
    }
    if ((dir == 1) && (acc <= max_acc) && (detectOnGround())) {
    acc += 0.1;
    }
    wallCollide()
    x += acc / 50 * (block_width);
    y += accy / 50 * (block_width);
    onGround = detectOnGround()
    if (accy + 0.1 >= term_vel){
      accy = term_vel;
    }
    else{
      accy += 0.1;
    }
    ceilCollide();
    bumperUpdate();
    bumperCollide();
    if (y >= 0) {
      y = 0;
    }

    //console.log(x);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for ( platform of plats ){
      drawIcePlatform(platform.platX, platform.platY, platform.platWidth, platform.type);
    }
    for ( wall of walls ){
      drawIceWall(wall.wallX, wall.wallY, wall.wallHeight, wall.type);
    }
    for ( bump of bumpers ){
      drawBumper(bump.bX, bump.bY);
    }
    //drawIcePlatform(0, canvas.height - block_width * 5, 8);
    ctx.drawImage(end_goal, (endX * block_width) - x + canvas.width / 2, (endY * block_width) - y + block_width + canvas.height / 2, block_width, block_width);
    if (dir == -1){
      ctx.save();
      //ctx.translate(penguin.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(penguin, - (canvas.width / 2) - block_width * 2, canvas.height / 2 - block_width, block_width * 2, block_width);
      ctx.restore();
    }
    else{
      ctx.drawImage(penguin, canvas.width / 2, canvas.height / 2 - block_width, block_width * 2, block_width);
    }
    //ctx.scale(dir, 1);
    //ctx.translate(0 - (block_width * 2), 0);
    //ctx.drawImage(left_btn, 0, canvas.height * 2/3, canvas.width / 3, canvas.height / 3);
    //ctx.drawImage(right_btn, canvas.width / 3, canvas.height * 2/3, canvas.width / 3, canvas.height / 3);
    //ctx.drawImage(jump_btn, canvas.width * 2/3, canvas.height * 2/3, canvas.width / 3, canvas.height / 3);
    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
animate();
