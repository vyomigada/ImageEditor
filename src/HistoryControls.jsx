export default function HistoryControls({
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  currentHistoryIndex,
  historyLength,
}) {
  return (
    <div className="history-controls">
      <div className="history-info">
        <span>
          History: {currentHistoryIndex + 1} / {historyLength}
        </span>
      </div>
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className="history-btn"
        title="Undo (Ctrl+Z)"
      >
        ↶ Undo
      </button>
      <button
        onClick={onRedo}
        disabled={!canRedo}
        className="history-btn"
        title="Redo (Ctrl+Y)"
      >
        ↷ Redo
      </button>
    </div>
  );
}
