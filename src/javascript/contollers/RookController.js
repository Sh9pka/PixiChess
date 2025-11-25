import Piece from "./PieceController";
export default class Rook extends Piece {
    constructor(id, rank, color, positionX, positionY, sprite) {
        super(id, rank, color, positionX, positionY);
        this.sprite = sprite;
    }

    canMove(newX, newY, boardPieces) {     
        if (newX > 7 || newX < 0 || newY > 7 || newY < 0) return false;   
        if (newX === this.positionX || newY === this.positionY) {
            const dx = Math.sign(newX - this.positionX);
            const dy = Math.sign(newY - this.positionY);

            let x = this.positionX + dx;
            let y = this.positionY + dy;

            while (x !== newX || y !== newY) {
                const blocked = boardPieces.some(p => p.positionX === x && p.positionY === y);
                if (blocked) return false;

                x += dx;
                y += dy;
            }
            const enemy = boardPieces.find(p => 
                p.positionX === newX && 
                p.positionY === newY && 
                p.color !== this.color
            );
            if (enemy !== undefined) {
                this.kill(enemy, boardPieces)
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
        return false;
    }
}