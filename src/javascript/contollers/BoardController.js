import * as PIXI from "pixi.js";
import { enableDrag } from "./MoveController.js";

import Pawn from "./PawnController.js";
import Queen from "./QueenController.js";
import King from "./KingController.js";
import Rook from "./RookController.js";
import Bishop from "./BishopController.js";
import Knight from "./KnightController.js";

const order = [Rook, Knight, Bishop, Queen, King, Bishop, Knight, Rook];
const boardPieces = []

export function createBoard(container) {
  const count = 8;
  const size = 75;

  for (let y = 0; y < count; y++) {
    for (let x = 0; x < count; x++) {
      const isLight = (x + y) % 2 === 0;

      const cell = new PIXI.Graphics()
        .rect(x * size, y * size, size, size)
        .fill(isLight ? 0xffffff : 0x444444);

      container.addChild(cell);
    }
  }
}

const piecesPaths = {
  white: {
    king: "src/assets/images/ChessPieces/king_white.png",
    queen: "src/assets/images/ChessPieces/queen_white.png",
    rook: "src/assets/images/ChessPieces/rook_white.png",
    bishop: "src/assets/images/ChessPieces/bishop_white.png",
    knight: "src/assets/images/ChessPieces/knight_white.png",
    pawn: "src/assets/images/ChessPieces/pawn_white.png"
  },
  black: {
    king: "src/assets/images/ChessPieces/king_black.png",
    queen: "src/assets/images/ChessPieces/queen_black.png",
    rook: "src/assets/images/ChessPieces/rook_black.png",
    bishop: "src/assets/images/ChessPieces/bishop_black.png",
    knight: "src/assets/images/ChessPieces/knight_black.png",
    pawn: "src/assets/images/ChessPieces/pawn_black.png"
  }
};

const pieces = {};

export async function loadPiecesAssets() {
  const urls = [];

  for (const color in piecesPaths) {
    for (const piece in piecesPaths[color]) {
      urls.push(piecesPaths[color][piece]);
    }
  }

  await PIXI.Assets.load(urls);

  for (const color in piecesPaths) {
    pieces[color] = {};
    for (const piece in piecesPaths[color]) {
      pieces[color][piece] = PIXI.Texture.from(piecesPaths[color][piece]);
    }
  }
}

export function placePieces(container) {
  const cellSize = 75;
  let id = 0;

  for (let i = 0; i < 8; i++) {
    const WhiteClass = order[i];
    const BlackClass = order[i];

    const whiteSprite = new PIXI.Sprite(pieces.white[WhiteClass.name.toLowerCase()]);
    whiteSprite.width = whiteSprite.height = cellSize;
    whiteSprite.x = i * cellSize;
    whiteSprite.y = 7 * cellSize;
    container.addChild(whiteSprite);
    const whitePiece = new WhiteClass(id++, WhiteClass.name, "white", i, 7, whiteSprite);
    boardPieces.push(whitePiece);
    enableDrag(whiteSprite, whitePiece, boardPieces);

    const blackSprite = new PIXI.Sprite(pieces.black[BlackClass.name.toLowerCase()]);
    blackSprite.width = blackSprite.height = cellSize;
    blackSprite.x = i * cellSize;
    blackSprite.y = 0 * cellSize;
    container.addChild(blackSprite);
    const blackPiece = new BlackClass(id++, BlackClass.name, "black", i, 0, blackSprite);
    boardPieces.push(blackPiece);
    enableDrag(blackSprite, blackPiece, boardPieces);
  }

  for (let i = 0; i < 8; i++) {
      const whitePawnSprite = new PIXI.Sprite(pieces.white.pawn);
      whitePawnSprite.width = whitePawnSprite.height = cellSize;
      whitePawnSprite.x = i * cellSize;
      whitePawnSprite.y = 6 * cellSize;
      container.addChild(whitePawnSprite);
      const whitePawn = new Pawn(id++, "pawn", "white", i, 6, whitePawnSprite);
      boardPieces.push(whitePawn);
      enableDrag(whitePawnSprite, whitePawn, boardPieces);

      const blackPawnSprite = new PIXI.Sprite(pieces.black.pawn);
      blackPawnSprite.width = blackPawnSprite.height = cellSize;
      blackPawnSprite.x = i * cellSize;
      blackPawnSprite.y = 1 * cellSize;
      container.addChild(blackPawnSprite);
      const blackPawn = new Pawn(id++, "pawn", "black", i, 1, blackPawnSprite);
      boardPieces.push(blackPawn);
      enableDrag(blackPawnSprite, blackPawn, boardPieces);
  }

  console.log(boardPieces);
  
}
