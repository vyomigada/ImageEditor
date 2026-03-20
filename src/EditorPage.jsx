import { useState, useRef, useEffect } from "react";
import CanvasEditor from "./CanvasEditor";
import Toolbar from "./Toolbar";
import HistoryControls from "./HistoryControls";
import "./EditorPage.css";

export default function EditorPage({
  imageUrl,
  currentImageData,
  brightness,
  contrast,
  saturation,
  filterType,
  isDrawing,
  drawColor,
  drawSize,
  textOverlay,
  history,
  currentHistoryIndex,
  onImageUpload,
  onCrop,
  onRotate,
  onFlip,
  onBrightnessChange,
  onContrastChange,
  onSaturationChange,
  onApplyAdjustments,
  onApplyFilter,
  onToggleDrawing,
  onDrawColorChange,
  onDrawSizeChange,
  onAddText,
  onSaveState,
  onUndo,
  onRedo,
}) {
  const [showToolsPanel, setShowToolsPanel] = useState(true);

  return (
    <div className="editor-page">
      {/* Top Toolbar - Always visible */}
      <div className="editor-top-toolbar">
        <div className="toolbar-top-section">
          <button
            className="menu-toggle"
            onClick={() => setShowToolsPanel(!showToolsPanel)}
            title="Toggle tools panel"
          >
            {showToolsPanel ? "◀ Hide Tools" : "▶ Show Tools"}
          </button>

          <HistoryControls
            onUndo={onUndo}
            onRedo={onRedo}
            canUndo={currentHistoryIndex > 0}
            canRedo={currentHistoryIndex < history.length - 1}
            currentHistoryIndex={currentHistoryIndex}
            historyLength={history.length}
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="editor-main">
        {/* Left Tools Panel - Collapsible */}
        {showToolsPanel && (
          <aside className="editor-tools-panel">
            <Toolbar
              imageUrl={imageUrl}
              onImageUpload={onImageUpload}
              onCrop={onCrop}
              onRotate={onRotate}
              onFlip={onFlip}
              onBrightnessChange={onBrightnessChange}
              onContrastChange={onContrastChange}
              onSaturationChange={onSaturationChange}
              onApplyAdjustments={onApplyAdjustments}
              onApplyFilter={onApplyFilter}
              onToggleDrawing={onToggleDrawing}
              onDrawColorChange={onDrawColorChange}
              onDrawSizeChange={onDrawSizeChange}
              onAddText={onAddText}
              brightness={brightness}
              contrast={contrast}
              saturation={saturation}
              isDrawing={isDrawing}
              drawColor={drawColor}
              drawSize={drawSize}
            />
          </aside>
        )}

        {/* Center Canvas - Full Size */}
        <main className="editor-canvas-area">
          {!imageUrl && !currentImageData ? (
            <div className="empty-state">
              <div className="empty-state-content">
                <h2>Welcome to Image Editor</h2>
                <p>Upload an image to get started</p>
                <div className="empty-state-steps">
                  <div className="step">
                    <span className="step-number">1</span>
                    <p>
                      Click <strong>📁 Upload Image</strong> in the tools panel
                    </p>
                  </div>
                  <div className="step">
                    <span className="step-number">2</span>
                    <p>Use various editing tools to enhance your image</p>
                  </div>
                  <div className="step">
                    <span className="step-number">3</span>
                    <p>View analytics in the Analytics page</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="canvas-wrapper">
              <CanvasEditor
                imageUrl={imageUrl}
                onSaveState={onSaveState}
                currentImageData={currentImageData}
                brightness={brightness}
                contrast={contrast}
                saturation={saturation}
                filterType={filterType}
                isDrawing={isDrawing}
                drawColor={drawColor}
                drawSize={drawSize}
                textOverlay={textOverlay}
              />
            </div>
          )}
        </main>

        {/* Right Info Panel */}
        <aside className="editor-info-panel">
          <div className="info-section">
            <h3>Quick Info</h3>
            <div className="info-item">
              <label>Image Loaded:</label>
              <span className={imageUrl ? "yes" : "no"}>
                {imageUrl ? "✅ Yes" : "❌ No"}
              </span>
            </div>
            <div className="info-item">
              <label>Drawing Mode:</label>
              <span className={isDrawing ? "yes" : "no"}>
                {isDrawing ? "✏️ ON" : "⭕ OFF"}
              </span>
            </div>
            <div className="info-item">
              <label>History:</label>
              <span>
                {currentHistoryIndex + 1} / {history.length}
              </span>
            </div>
          </div>

          <div className="info-section">
            <h3>Current Settings</h3>
            <div className="info-item">
              <label>Brightness:</label>
              <span>{brightness}%</span>
            </div>
            <div className="info-item">
              <label>Contrast:</label>
              <span>{contrast}%</span>
            </div>
            <div className="info-item">
              <label>Saturation:</label>
              <span>{saturation}%</span>
            </div>
            <div className="info-item">
              <label>Filter:</label>
              <span>{filterType}</span>
            </div>
            {textOverlay && (
              <div className="info-item">
                <label>Text:</label>
                <span className="text-preview">"{textOverlay}"</span>
              </div>
            )}
          </div>

          <div className="info-section shortcuts">
            <h3>Keyboard Shortcuts</h3>
            <ul>
              <li>
                <kbd>Ctrl + Z</kbd> - Undo
              </li>
              <li>
                <kbd>Ctrl + Y</kbd> - Redo
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
