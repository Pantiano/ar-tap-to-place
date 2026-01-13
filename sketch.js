let catModel, mouseModel;
let catTex, mouseTex;

let placedObjects = [];
let currentModel = 'mouse';

function preload() {
  catModel = loadModel('Cat.obj', true);
  mouseModel = loadModel('Mouse.obj', true);

  catTex = loadImage('Cat_diffuse.jpg');
  mouseTex = loadImage('Mouse.jpg');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  textureMode(NORMAL);

  perspective(PI / 3, width / height, 1, 5000);
  camera(0, 0, 800, 0, 0, 0, 0, 1, 0);
}

function draw() {
  background(190);

  ambientLight(180);
  directionalLight(255, 255, 255, 0.5, -1, -0.3);

  for (let obj of placedObjects) {
    push();

    let floatY = sin(frameCount * 0.03 + obj.phase) * 10;
    translate(obj.x, obj.y + floatY, obj.z);

    rotateY(frameCount * 0.15);

    texture(obj.texture);
    noStroke();

    scale(obj.scale);
    model(obj.model);

    pop();
  }
}

function mousePressed() {
  if (mouseY < 60) return;

  let x = mouseX - width / 2;
  let y = mouseY - height / 2;

  if (currentModel === 'cat') {
    placedObjects.push({
      model: catModel,
      texture: catTex,
      x, y, z: 0,
      scale: 0.6,
      phase: random(TWO_PI)
    });
  } else {
    placedObjects.push({
      model: mouseModel,
      texture: mouseTex,
      x, y, z: 0,
      scale: 0.5,
      phase: random(TWO_PI)
    });
  }
}

function selectModel(name) {
  currentModel = name;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
