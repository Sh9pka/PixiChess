import Piece from "./PieceController.js";

export default class Pawn extends Piece {
     constructor(id, rank, color, positionX, positionY, sprite) {
        super(id, rank, color, positionX, positionY);
        this.sprite = sprite;
    }

    canMove(newX, newY, boardPieces) {
        if (newX > 7 || newX < 0 || newY > 7 || newY < 0) return false;
        const direction = this.color === "white" ? -1 : 1;
        const startPosition = this.color === "white" ? 6 : 1;

        if (newX === this.positionX) {
                if (newY === this.positionY + direction) {
                    return !boardPieces.some(p => p.positionX === newX && p.positionY === newY);
                }
                if (newY === this.positionY + direction * 2 && this.positionY === startPosition) {
                    const intermediateY = this.positionY + direction;
                        return !boardPieces.some(p => 
                            (p.positionX === newX && p.positionY === newY) ||
                            (p.positionX === newX && p.positionY === intermediateY)
                        );
                }
            }
            if ((newX === this.positionX - 1 || newX === this.positionX + 1) && newY === this.positionY + direction) {
                const enemy = boardPieces.find(p => 
                    p.positionX === newX && 
                    p.positionY === newY && 
                    p.color !== this.color
                );
                if (enemy !== undefined) {
                    this.kill(enemy, boardPieces)
                    return true;
                }
            }
        
        return false;
    }
}