import Piece from "./PieceController";
export default class Bishop extends Piece {
    constructor(id, rank, color, positionX, positionY, sprite) {
        super(id, rank, color, positionX, positionY);
        this.sprite = sprite;
    }


    canMove(newX, newY, boardPieces) {
        if (newX > 7 || newX < 0 || newY > 7 || newY < 0) return false;
        const dx = newX - this.positionX;
        const dy = newY - this.positionY;
        
        if (Math.abs(dx) !== Math.abs(dy)) return false;
        const stepX = Math.sign(dx);
        const stepY = Math.sign(dy);

        let x = this.positionX + stepX;
        let y = this.positionY + stepY;

        while (x !== newX || y !== newY) {
            const blocked = boardPieces.some(p => p.positionX === x && p.positionY === y);
            if (blocked) return false;

            x += stepX;
            y += stepY;
        }

        const enemy = boardPieces.find(p =>
            p.positionX === newX &&
            p.positionY === newY &&
            p.color !== this.color
        );

        if (enemy) {
            this.kill(enemy, boardPieces);
            return true;
        }

        const friendly = boardPieces.some(p =>
            p.positionX === newX &&
            p.positionY === newY &&
            p.color === this.color
        );

        if (friendly) return false;

        return true;
    }


}