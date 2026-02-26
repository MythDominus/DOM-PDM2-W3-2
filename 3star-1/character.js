class Character {
    #x;
    #y;
    #xSpeed;
    #ySpeed;
    #colour;
    #name;

    /**
     * Creates a new character
     * @param {number} x The centre x coordinate
     * @param {number} y The centre y coordinate
     * @param {Color} colour 
     * @param {string} name
     */
    constructor(x, y, colour, name) {
        this.#x = x;
        this.#y = y;
        this.#xSpeed = 0;
        this.#ySpeed = 0;
        this.#colour = colour;
        this.#name = name;

    }

    /**
     * Draw the character
     */
    draw() {
        rectMode(CENTER);
        fill(this.#colour);
        square(this.#x, this.#y, 50);
        textAlign(CENTER, CENTER);
        fill(255);
        text(this.#name, this.#x, this.#y);
    }

    /**
     * Gets the x coordinate of the character
     * @returns {number}
     */
    getX() {
        return this.#x;
    }

    /**
     * Gets the y coordinate of the character
     * @returns {number}
     */
    getY() {
        return this.#y;
    }

    /**
     * Move the character
     */
    move() {
        this.#x += this.#xSpeed;
        this.#y += this.#ySpeed;
    }

    /**
     * Changes the x speed of the character
     * @param {number} newSpeed 
     */
    setXSpeed(newSpeed) {
        this.#xSpeed = newSpeed;
    }

    /**
     * Changes the y speed of the character
     * @param {number} newSpeed 
     */
    setYSpeed(newSpeed) {
        this.#ySpeed = newSpeed;
    }
}


class Enemy extends Character {
    #MOVE_RIGHT = 1;
    #MOVE_LEFT = 2;
    #MOVE_UP = 3;
    #MOVE_DOWN = 4;
    #MOVE_CROSS = 5; 
    static #SIZE = 50
    #speed;
    #state;
    #pathStage = 0;

    /**
     * Creates a new Enemy that moves at the given speed. The 
     * Enemy will move around the edges of the canvas by itself.
     * @param {number} speed 
     */
    constructor(speed) {
        super(Enemy.#SIZE / 2, height - Enemy.#SIZE / 2, color(0, 0, 255), "Enemy");
        this.#speed = speed;
        this.#state = this.#MOVE_RIGHT;
    }

    /**
     * @override
     */
    draw() {
        super.draw();
        switch (this.#state) {
            case this.#MOVE_RIGHT:
                this.#moveRight();
                break;
            case this.#MOVE_UP:
                this.#moveUp();
                break;
            case this.#MOVE_CROSS:
                this.#moveAcross();
                break;
            case this.#MOVE_LEFT:
                this.#moveLeft();
                break;
            case this.#MOVE_DOWN:
                this.#moveDown();
                break;
        }
        super.move();
    }

    #moveRight() {
        this.setXSpeed(this.#speed);
        this.setYSpeed(0);
        // If hit the right wall, start going up
        if (this.getX() >= width - Enemy.#SIZE / 2) {
            this.#state = this.#MOVE_UP;
        }
        //if enemy in top left corner, start moving across) 
        if (this.pathStage === 2 && this.getX() >= width - Enemy.#SIZE) {
            this.#state = this.#MOVE_CROSS; 
            this.#pathStage = 0;
        }
    }

    #moveUp() {
        this.setXSpeed(0);
        this.setYSpeed(-this.#speed);
        
        if (this.#pathStage === 0 && this.getY() <= height / 2) {
            this.#state = this.#MOVE_CROSS;
            this.#pathStage = 1;
        }
        else if (this.#pathStage === 1 && this.getY() <= Enemy.#SIZE / 2) {
            this.#state = this.#MOVE_LEFT;
            this.#pathStage = 2;
        }
    }

    #moveLeft() {
        this.setXSpeed(-this.#speed);
        this.setYSpeed(0);
        // If hit the left wall, start going down
        if (this.getX() <= Enemy.#SIZE / 2) {
            this.#state = this.#MOVE_UP;
        }
    }

    #moveDown() {
        this.setXSpeed(0);
        this.setYSpeed(this.#speed);
        if (this.getY() >= height - Enemy.#SIZE / 2) {
            this.#state = this.#MOVE_RIGHT;
            this.#pathStage = 0;
            }
        }

    #moveAcross() {
        this.setXSpeed(-this.#speed);
        this.setYSpeed(0);

        if (this.getX() <= Enemy.#SIZE / 2) {
            this.#state = this.#MOVE_UP;
        }
    }
}

    



class Hero extends Character {
    static STOP = 0;
    static MOVE_RIGHT = 1;
    static MOVE_LEFT = 2;
    static MOVE_UP = 3;
    static MOVE_DOWN = 4;
    #speed;
    #state;

    constructor(x, y) {
        super(x, y, color(255, 140, 0), "Hero");
        this.#speed = 2;
        this.#state = Hero.STOP;
    } // <--- This was missing!

    /** @override */
    draw() {
        super.draw();
        switch (this.#state) {
            case Hero.MOVE_RIGHT:
                this.#turnRight();
                break;
            case Hero.MOVE_UP:
                this.#turnUp();
                break;
            case Hero.MOVE_LEFT:
                this.#turnLeft();
                break;
            case Hero.MOVE_DOWN:
                this.#turnDown();
                break;
            case Hero.STOP:
                this.setXSpeed(0);
                this.setYSpeed(0);
                break;
        }
        super.move();
    }
    
    changeState(newState) {
        this.#state = newState;
    }

    #turnRight() {
        this.setXSpeed(this.#speed);
        this.setYSpeed(0);
    }
    
    #turnUp() {
        this.setXSpeed(0);
        this.setYSpeed(-this.#speed);
    }
    #turnLeft() {
        this.setXSpeed(-this.#speed);
        this.setYSpeed(0);
    }
    #turnDown() {
        this.setXSpeed(0);
        this.setYSpeed(this.#speed);
    } 
}