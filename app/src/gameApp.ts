import Phaser from "phaser";
import { GameEngine, createDrawPlayGame, drawPlayRules } from "engine";
import type { GameState, PlayerIntent } from "engine";
import { GameScene } from "renderer";
import { wireCapacitorLifecycle } from "./platform/capacitorLifecycle";

export function startGameApp(mount: HTMLElement) {
  let state: GameState = createDrawPlayGame(12345);
  const engine = new GameEngine(drawPlayRules);

  const phasePill = document.getElementById("phasePill");
  const scoreBox  = document.getElementById("scoreBox");
  const hintBar   = document.getElementById("hintBar");
  const actionBtn = document.getElementById("actionBtn") as HTMLButtonElement | null;
  const resetBtn  = document.getElementById("resetBtn") as HTMLButtonElement | null;
  const cmdLog    = document.getElementById("cmdLog");

  const renderHud = () => {
    const pid = state.turn.currentPlayerId;
    const playerName = state.players[pid]?.name ?? pid;
    const phase = state.turn.phase;
    const p1Score = state.players["P1"]?.score ?? 0;
    const p2Score = state.players["P2"]?.score ?? 0;

    if (scoreBox) {
      scoreBox.textContent = `P1: ${p1Score}  |  P2: ${p2Score}`;
    }

    if (state.gameOver) {
      const winnerId = state.gameOver.winnerPlayerId;
      const winner = (winnerId && state.players[winnerId]?.name) || winnerId || "Draw";
      if (phasePill) {
        phasePill.textContent = `GAME OVER • ${winner} Wins`;
        phasePill.className = "pill end";
      }
      if (hintBar) {
        hintBar.textContent = `🎉 ${winner} wins! (${state.gameOver.reason}) Click "Reset Game" to play again.`;
      }
      if (actionBtn) {
        actionBtn.textContent = "Play Again";
        actionBtn.disabled = false;
      }
    } else {
      if (phasePill) {
        phasePill.textContent = `${playerName} • ${phase}`;
        phasePill.className = phase === "MAIN" ? "pill main" : phase === "END" ? "pill end" : "pill";
      }

      if (phase === "DRAW") {
        if (hintBar) hintBar.textContent = `Step 1 (${playerName}): Click "Draw Card" (or click the table) to draw a card.`;
        if (actionBtn) { actionBtn.textContent = "Draw Card"; actionBtn.disabled = false; }
      } else if (phase === "MAIN") {
        if (hintBar) hintBar.textContent = `Step 2 (${playerName}): Click a card in ${playerName}'s hand to play it to the table.`;
        if (actionBtn) { actionBtn.textContent = "Select a Card in Hand"; actionBtn.disabled = true; }
      } else if (phase === "END") {
        if (hintBar) hintBar.textContent = `Step 3 (${playerName}): Click "End Turn" (or press E) to pass the turn.`;
        if (actionBtn) { actionBtn.textContent = "End Turn (E)"; actionBtn.disabled = false; }
      }
    }

    if (cmdLog) {
      const entries = state.actionLog ?? [];
      if (entries.length === 0) {
        cmdLog.innerHTML = `<div class="log-item">Ready (seed: ${state.rng.seed}). Take an action to see SystemCommand[] output.</div>`;
      } else {
        const recent = entries.slice(-14).reverse();
        cmdLog.innerHTML = recent
          .map((entry) => {
            const cmd = entry.command as { type?: string; playerId?: string };
            const who = cmd.playerId ? ` (${cmd.playerId})` : "";
            return `<div class="log-item">#${entry.idx + 1} ${cmd.type ?? "CMD"}${who}</div>`;
          })
          .join("");
      }
    }
  };

  const getState = () => state;
  const dispatch = (intent: PlayerIntent) => {
    state = engine.step(state, intent);
    renderHud();
  };

  const resetGame = () => {
    state = createDrawPlayGame(12345);
    renderHud();
  };

  actionBtn?.addEventListener("click", () => {
    if (state.gameOver) {
      resetGame();
      return;
    }
    const pid = state.turn.currentPlayerId;
    if (state.turn.phase === "DRAW") {
      dispatch({ type: "INTENT_DRAW", playerId: pid });
    } else if (state.turn.phase === "END") {
      dispatch({ type: "INTENT_END_TURN", playerId: pid });
    }
  });

  resetBtn?.addEventListener("click", resetGame);

  wireCapacitorLifecycle(
    () => {
      // placeholder: persist state/actionLog outside engine if desired
    },
    () => {
      // placeholder: restore if needed
    }
  );

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: mount,
    width: 900,
    height: 600,
    backgroundColor: "#0b3d2e",
    scene: [GameScene]
  };

  const game = new Phaser.Game(config);
  game.scene.start("GameScene", { getState, dispatch });
  renderHud();

  return { game, getState, dispatch };
}
