class Player {
    #x;
    #y;
    #xSpeed = 0;
    #state;


    /**
     * Creates a new Player in the centre of the canvas.
     */
    constructor() {
        this.reset();
    }


    /**
     * Resets the Player position to the starting point.
     */
    reset() {
        this.#x = width / 2;
        this.#y = height / 2;
        this.#state = 'alive';
        this.#xSpeed = 0;
    }


    /**
     * Move the player
     */
    move() {
        if (this.#state !== 'alive') {
            return;
        }

        this.#x += this.#xSpeed;

        if (this.#x < 0) {
            console.log("You died :(");
            this.#state = 'died';
        } else if (this.#x > width) {
            console.log("You win!");
            this.#state = 'win';
        }
    }

    draw() {
        if (this.#state === 'died') {
            fill(100); 
        } else if (this.#state === 'win') {
            fill(0, 255, 0); 
        } else {
            fill(255, 0, 0);
        }
        square(this.#x, this.#y, 50);
    }

    setXSpeed(newSpeed) {
        if (this.#state === 'alive') {
            this.#xSpeed = newSpeed;
        }
    }

    /**
     * Draw the player
     */
    getState() {
        return this.#state;
    }
}