import { endGame } from "./GameController.js";

export default class Piece {
    constructor(id, type, color, x, y, sprite) {
        this.id = id;
        this.type = type;
        this.color = color;
        this.positionX = x;
        this.positionY = y;
        this.sprite = sprite;
    }

    canMove(newX, newY, boardPieces) {
        return false;
    }

    move(newX, newY) {
        this.positionX = newX;
        this.positionY = newY;
        if (this.sprite) {
            this.sprite.x = newX * 75;
            this.sprite.y = newY * 75;
        }
    }

    kill(target, boardPieces) {
        if (target.type === "King") {
            endGame(target, boardPieces)
        }
        target.die(boardPieces);
    }

    die(boardPieces) {
        if (this.sprite && this.sprite.parent) {
            this.sprite.parent.removeChild(this.sprite);
        }
        this.sprite = null;
        const index = boardPieces.indexOf(this);
        if (index !== -1) boardPieces.splice(index, 1);
        console.log(boardPieces);
    }
}