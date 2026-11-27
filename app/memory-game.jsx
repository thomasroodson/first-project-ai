"use client";

import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const palette = {
  K: "#2b1d16",
  S: "#ffd3b6",
  R: "#e63946",
  G: "#2a9d4f",
  Y: "#ffca3a",
  B: "#3a86ff",
  L: "#72c4ff",
  W: "#ffffff",
  P: "#ff7aa2",
  N: "#8d5524",
};

const confettiColors = [
  "#e63946",
  "#ffca3a",
  "#3a86ff",
  "#ff7aa2",
  "#2a9d4f",
  "#72c4ff",
];

let confettiPromise;
let celebrationToken = 0;
let celebrationFrame = 0;

function loadConfetti() {
  confettiPromise ??= import("canvas-confetti").then((mod) => mod.default);
  return confettiPromise;
}

function stopCelebration() {
  celebrationToken += 1;
  if (celebrationFrame) {
    window.cancelAnimationFrame(celebrationFrame);
    celebrationFrame = 0;
  }
  confettiPromise?.then((confetti) => confetti.reset());
}

async function celebrateWin() {
  stopCelebration();
  const token = celebrationToken;
  const confetti = await loadConfetti();
  if (token !== celebrationToken) return;

  const end = Date.now() + 2500;

  confetti({
    particleCount: 80,
    spread: 100,
    origin: { y: 0.65 },
    colors: confettiColors,
    disableForReducedMotion: true,
  });

  (function frame() {
    if (token !== celebrationToken) return;

    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: confettiColors,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: confettiColors,
      disableForReducedMotion: true,
    });

    if (Date.now() < end) {
      celebrationFrame = requestAnimationFrame(frame);
    }
  })();
}

function scheduleIdle(work) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(work, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(work, 200);
  return () => window.clearTimeout(id);
}

const star = [
  "................",
  ".......KK.......",
  "......KYYK......",
  "......KYYK......",
  ".....KYYYYK.....",
  ".KKKKKYYYYKKKKK.",
  "KYYYYYYYYYYYYYYK",
  ".KYYYYYYYYYYYYK.",
  "..KYYYYYYYYYYK..",
  "...KYYYYYYYYK...",
  "...KYYYYYYYYK...",
  "..KYYYYKKYYYYK..",
  "..KYYKK..KKYYK..",
  ".KKYYK....KYYKK.",
  ".KKKK......KKKK.",
  "................",
];

const characters = [
  {
    name: "MÔNICA",
    sprite: [
      ".....KKKKKK.....",
      "...KKKKKKKKKK...",
      "..KKKKKKKKKKKK..",
      "..KKKSKKSKKSKK..",
      ".KKKSSKSSKSSKKK.",
      ".KKKSSSSSSSSKKK.",
      ".KKSPSSSSSSPSKK.",
      "..KKSSKWWKSSKK..",
      "...KKSSSSSSKK...",
      "....KKKKKKKK....",
      "....KRRRRRRK....",
      "...KSRRRRRRSK...",
      "...KKRRRRRRKK...",
      "....KRRRRRRK....",
      "....KSS..SSK....",
      "....KKK..KKK....",
    ],
  },
  {
    name: "CEBOLINHA",
    sprite: [
      "..K.K..KK..K.K..",
      "...K.K.KK.K.K...",
      "....KKKKKKKK....",
      "...KSSSSSSSSK...",
      "..KSSSKSSKSSSK..",
      "..KSSSSSSSSSSK..",
      "..KSPSSSSSSPSK..",
      "...KSSKKKKSSK...",
      "...KSSSSSSSSK...",
      "....KKKKKKKK....",
      "....KGGGGGGK....",
      "...KSGGGGGGSK...",
      "...KKGGGGGGKK...",
      "....KKKKKKKK....",
      "....KWW..WWK....",
      "....KKK..KKK....",
    ],
  },
  {
    name: "CASCÃO",
    sprite: [
      "...KK.KKKK.KK...",
      "..KKKKKKKKKKKK..",
      "..KKKSSSSSSKKK..",
      "..KKSSSSSSSSKK..",
      "..KSSKSSSSKSSK..",
      "..KSSSSSSSSSSK..",
      "..KSNSSSSSSNSK..",
      "...KSSKKKKSSK...",
      "...KSSSSSSSSK...",
      "....KKKKKKKK....",
      "....KYYYYYYK....",
      "...KSYYYYYYSK...",
      "...KKRYYYYRKK...",
      "....KRRRRRRK....",
      "....KSS..SSK....",
      "....KKK..KKK....",
    ],
  },
  {
    name: "MAGALI",
    sprite: [
      ".....KKKKKK.....",
      "...KKKKKKKKKK...",
      "..KKKKKKKKKKKK..",
      "..KKKSSKKSSKKK..",
      "..KKSSKSSKSSKK..",
      "..KKSSSSSSSSKK..",
      "..KKSPSSSSPSKK..",
      "...KKSSKKSSKK...",
      "...KKSSSSSSKK...",
      "....KKKKKKKK....",
      "....KYYYYYYK....",
      "...KSYRRRRYSK...",
      "...KKYGGGGYKK...",
      "....KYYYYYYK....",
      "....KSS..SSK....",
      "....KKK..KKK....",
    ],
  },
  {
    name: "SANSÃO",
    sprite: [
      "...KKK....KKK...",
      "..KBBBK..KBBBK..",
      "..KBWBK..KBWBK..",
      "..KBBBK..KBBBK..",
      "...KKKKKKKKKK...",
      "..KBBBBBBBBBBK..",
      "..KBBKBBBBKBBK..",
      "..KBBBBPPBBBBK..",
      "..KBBWWWWWWBBK..",
      "...KBBKWWKBBK...",
      "....KKKKKKKK....",
      "....KBBWWBBK....",
      "...KBBBWWBBBK...",
      "....KBBWWBBK....",
      "....KBB..BBK....",
      "....KKK..KKK....",
    ],
  },
  {
    name: "BIDU",
    sprite: [
      "................",
      "....KKKKKKKK....",
      "...KLLLLLLLLK...",
      "..KKLLLLLLLLKK..",
      ".KBBLLKLLKLLBBK.",
      ".KBBLLLLLLLLBBK.",
      ".KBBLLKKKKLLBBK.",
      ".KBBLLLLLLLLBBK.",
      "..KKLLKLLKLLKK..",
      "....KKKKKKKK....",
      "....KRRRRRRK....",
      "....KLLLLLLK....",
      "...KLLLLLLLLK...",
      "....KLLLLLLK....",
      "....KLL..LLK....",
      "....KKK..KKK....",
    ],
  },
];

const initialDeck = [...characters, ...characters];
const pairCount = characters.length;
const spriteCache = new Map();

function shuffle(deck) {
  const result = [...deck];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function drawSprite(context, sprite) {
  let buffer = spriteCache.get(sprite);
  if (!buffer) {
    buffer = document.createElement("canvas");
    buffer.width = 16;
    buffer.height = 16;
    const bufferContext = buffer.getContext("2d");
    sprite.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const color = palette[row[x]];
        if (!color) continue;
        bufferContext.fillStyle = color;
        bufferContext.fillRect(x, y, 1, 1);
      }
    });
    spriteCache.set(sprite, buffer);
  }

  context.imageSmoothingEnabled = false;
  context.clearRect(0, 0, 16, 16);
  context.drawImage(buffer, 0, 0);
}

const Card = memo(function Card({
  character,
  revealed,
  matched,
  disabled,
  index,
  onChoose,
}) {
  const canvasRef = useRef(null);
  const faceUp = revealed || matched;
  const sprite = faceUp ? character.sprite : star;

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!context) return;
    drawSprite(context, sprite);
  }, [sprite]);

  return (
    <button
      className={`card${revealed ? " flipped" : ""}${matched ? " matched" : ""}`}
      type="button"
      aria-label={faceUp ? character.name : "Carta virada para baixo"}
      aria-pressed={faceUp}
      disabled={disabled}
      onClick={() => onChoose(index)}
    >
      <canvas ref={canvasRef} width="16" height="16" aria-hidden="true" />
      {faceUp ? <span className="card-name">{character.name}</span> : null}
    </button>
  );
});

export default function MemoryGame() {
  const [deck, setDeck] = useState(() => shuffle(initialDeck));
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [locked, setLocked] = useState(false);
  const timeoutRef = useRef(null);
  const stateRef = useRef({ deck, open, matched, locked });

  useLayoutEffect(() => {
    stateRef.current = { deck, open, matched, locked };
  });

  const startGame = useCallback(() => {
    window.clearTimeout(timeoutRef.current);
    stopCelebration();
    setDeck(shuffle(initialDeck));
    setOpen([]);
    setMatched([]);
    setLocked(false);
  }, []);

  const chooseCard = useCallback((index) => {
    const state = stateRef.current;
    if (
      state.locked ||
      state.open.includes(index) ||
      state.matched.includes(index)
    )
      return;

    const nextOpen = [...state.open, index];
    setOpen(nextOpen);
    if (nextOpen.length !== 2) return;

    setLocked(true);
    if (state.deck[nextOpen[0]].name === state.deck[nextOpen[1]].name) {
      setMatched((cards) => [...cards, ...nextOpen]);
      setOpen([]);
      setLocked(false);
    } else {
      timeoutRef.current = window.setTimeout(() => {
        setOpen([]);
        setLocked(false);
      }, 900);
    }
  }, []);

  useEffect(() => {
    const cancelIdle = scheduleIdle(() => {
      void loadConfetti();
    });
    return () => {
      window.clearTimeout(timeoutRef.current);
      stopCelebration();
      cancelIdle();
    };
  }, []);

  useEffect(() => {
    if (matched.length === pairCount * 2) {
      void celebrateWin();
    }
  }, [matched.length]);

  const pairsFound = matched.length / 2;
  const won = pairsFound === pairCount;

  return (
    <>
      <div className="hud">
        <span aria-live="polite">
          Pares: {pairsFound} / {pairCount}
        </span>
        <button className="btn" type="button" onClick={startGame}>
          Recomeçar
        </button>
      </div>
      <section className="board" aria-label="Tabuleiro do jogo da memória">
        {deck.map((character, index) => (
          <Card
            key={index}
            index={index}
            character={character}
            revealed={open.includes(index)}
            matched={matched.includes(index)}
            disabled={matched.includes(index)}
            onChoose={chooseCard}
          />
        ))}
      </section>
      {won ? (
        <div className="win-box" role="status">
          <p>PARABÉNS! VOCÊ ACHOU TODOS OS PARES!</p>
          <button className="btn" type="button" onClick={startGame}>
            Jogar de Novo
          </button>
        </div>
      ) : null}
    </>
  );
}
