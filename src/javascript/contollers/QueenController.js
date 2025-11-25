import Piece from "./PieceController";
export default class Queen extends Piece {
    constructor(id, rank, color, positionX, positionY, sprite) {
        super(id, rank, color, positionX, positionY);
        this.sprite = sprite;
    }

    canMove(newX, newY, boardPieces) {
        if (newX > 7 || newX < 0 || newY > 7 || newY < 0) return false;
        
        const dx = newX - this.positionX;
        const dy = newY - this.positionY;

        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);

        const stepX = Math.sign(dx);
        const stepY = Math.sign(dy);

        const isStraight = (newX === this.positionX || newY === this.positionY);

        if (isStraight) {
            let x = this.positionX + stepX;
            let y = this.positionY + stepY;

            while (x !== newX || y !== newY) {
                if (boardPieces.some(p => p.positionX === x && p.positionY === y)) {
                    return false;
                }
                x += stepX;
                y += stepY;
            }
        }

        const isDiagonal = (absDx === absDy);

        if (isDiagonal) {
            let x = this.positionX + stepX;
            let y = this.positionY + stepY;

            while (x !== newX || y !== newY) {
                if (boardPieces.some(p => p.positionX === x && p.positionY === y)) {
                    return false;
                }
                x += stepX;
                y += stepY;
            }
        }

        if (!isStraight && !isDiagonal) {
            return false;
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