let moveLeft = "a", moveLeftUpper = "A";
let moveRight = "d", moveRightUpper = "D";
let moveUp = "w", moveUpUpper = "W";
let moveDown = "s", moveDownUpper = "S";

function setup() {
    createCanvas(0, 0);
}

function draw() {}


function keyPressed() {
    switch (key) {
        case moveLeft:
        case moveLeftUpper:
            console.log("move left");
            break;
        case moveRight:
        case moveRightUpper:
            console.log("move right");
            break;
        case moveUp:
        case moveUpUpper:
            console.log("move up");
            break;
        case moveDown:
        case moveDownUpper:
            console.log("move down");
            break;
        default:
            console.log("don't move");
    }
}