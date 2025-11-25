import { gameState, canPlayerMovePiece, switchPlayer } from "./GameController.js";

export function enableDrag(sprite, pieceInstance, boardPieces) {
    sprite.interactive = true;
    sprite.buttonMode = true;

    sprite
        .on("pointerdown", onDragStart)
        .on("pointerup", onDragEnd)
        .on("pointerupoutside", onDragEnd)
        .on("pointermove", onDragMove);

    sprite.dragData = null;
    sprite.dragging = false;

    function onDragStart(event) {
        if (!canPlayerMovePiece(pieceInstance.color)) {
            console.log(`Сейчас ходят ${gameState.currentPlayer}. Ждите своей очереди.`);
            return;
        }

        this.dragData = event.data;
        this.dragging = true;

        const position = this.dragData.getLocalPosition(this.parent);
        this.offsetX = this.x - position.x;
        this.offsetY = this.y - position.y;

        this.parent.addChild(this);
 
        boardPieces.forEach(piece => {
            if (piece.sprite !== this) {
                piece.sprite.interactive = false;
            }
        });
    }

    function onDragEnd() {
        if (!this.dragging) return;

        this.dragging = false;
        this.dragData = null;

        const newX = Math.round(this.x / 75);
        const newY = Math.round(this.y / 75);
        
        boardPieces.forEach(piece => {
            piece.sprite.interactive = true;
        });
        
        if (pieceInstance.canMove(newX, newY, boardPieces)) {
            pieceInstance.move(newX, newY);
            switchPlayer();
        } else {
            this.x = pieceInstance.positionX * 75;
            this.y = pieceInstance.positionY * 75;
        }
    }

    function onDragMove() {
        if (this.dragging) {
            const newPosition = this.dragData.getLocalPosition(this.parent);
            this.x = newPosition.x + this.offsetX;
            this.y = newPosition.y + this.offsetY;
        }
    }
}