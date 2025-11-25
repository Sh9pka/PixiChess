import Piece from "./PieceController";
export default class King extends Piece {
    constructor(id, rank, color, positionX, positionY, sprite) {
        super(id, rank, color, positionX, positionY);
        this.sprite = sprite;
    }

     canMove(newX, newY, boardPieces) {
        if (newX > 7 || newX < 0 || newY > 7 || newY < 0) return false;
        const dx = Math.abs(newX - this.positionX);
        const dy = Math.abs(newY - this.positionY);

        if (dx > 1 || dy > 1) return false;
        if (dx === 0 && dy === 0) return false;

        const friendly = boardPieces.some(p =>
            p.positionX === newX &&
            p.positionY === newY &&
            p.color === this.color
        );
        if (friendly) return false;

        const enemy = boardPieces.find(p =>
            p.positionX === newX &&
            p.positionY === newY &&
            p.color !== this.color
        );

        if (enemy) {
            this.kill(enemy, boardPieces);
            return true;
        }
        return true;
    }
}