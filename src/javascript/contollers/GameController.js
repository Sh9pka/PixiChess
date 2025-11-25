import * as PIXI from "pixi.js";
import { createBoard, placePieces, loadPiecesAssets } from "./BoardController.js";

const app = new PIXI.Application();
const gameBody = document.body.querySelector(".game")

await app.init({
  width: 600,
  height: 600,
  background: "#1e1e1e"
});

gameBody.appendChild(app.canvas);

createBoard(app.stage);

export const gameState = {
  currentPlayer: 'white',
  isGameActive: true
};

export function switchPlayer() {
  gameState.currentPlayer = gameState.currentPlayer === 'white' ? 'black' : 'white';
  console.log(`Ход игрока: ${gameState.currentPlayer}`);
}

export function canPlayerMovePiece(pieceColor) {
  return pieceColor === gameState.currentPlayer;
}

export function endGame (target, boardPieces) {
  const endGameModal = document.body.querySelector('.end-game');
  const engGameText = document.getElementById('game_text');
  if (target.color === "white") {
    console.log("Победа черных");
    boardPieces.find(p => {
      if (p.color === "white") {
        p.sprite.parent.removeChild(p.sprite);
      }
    })
    engGameText.innerText  = "Победа черных!"
    endGameModal.classList.remove('hidden')
  }
  if (target.color === "black") {
    console.log("Победа белых");
    boardPieces.find(p => {
      if (p.color === "black") {
        p.sprite.parent.removeChild(p.sprite);
      }
    })
    engGameText.innerText  = "Победа белых!"
    endGameModal.classList.remove('hidden')
  }
}

async function init() {
  await loadPiecesAssets();
  placePieces(app.stage);
}

init();