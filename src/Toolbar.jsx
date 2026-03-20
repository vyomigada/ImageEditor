import { useRef, useState } from "react";

export default function Toolbar({
  imageUrl,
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
  brightness,
  contrast,
  saturation,
  isDrawing,
  drawColor,
  drawSize,
}) {
  const fileInputRef = useRef(null);
  const [showTextDialog, setShowTextDialog] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [textSize, setTextSize] = useState(24);
  const [textColor, setTextColor] = useState("#FFFFFF");

  const handleImageUpload = (e) => {
    e.stopPropagation();
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onImageUpload(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddTextClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setShowTextDialog(true);
  };

  const handleTextConfirm = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (textInput.trim()) {
      onAddText(textInput, textSize, textColor);
      setTextInput("");
      setTextSize(24);
      setTextColor("#FFFFFF");
      setShowTextDialog(false);
    }
  };

  const handleTextCancel = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setShowTextDialog(false);
    setTextInput("");
    setTextSize(24);
    setTextColor("#FFFFFF");
  };

  const handleSafeClick = (handler) => (e) => {
    e.stopPropagation();
    e.preventDefault();
    handler(e);
  };

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h3>Image Upload</h3>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ display: "none" }}
        />
        <button onClick={() => fileInputRef.current?.click()}>
          📁 Upload Image
        </button>
      </div>

      <div className="toolbar-section">
        <h3>Transform Tools</h3>
        <button onClick={handleSafeClick(onCrop)} disabled={!imageUrl}>
          ✂️ Crop
        </button>
        <button onClick={handleSafeClick(onRotate)} disabled={!imageUrl}>
          🔄 Rotate 90°
        </button>
        <button
          onClick={handleSafeClick(() => onFlip("horizontal"))}
          disabled={!imageUrl}
        >
          ↔️ Flip H
        </button>
        <button
          onClick={handleSafeClick(() => onFlip("vertical"))}
          disabled={!imageUrl}
        >
          ↕️ Flip V
        </button>
      </div>

      <div className="toolbar-section">
        <h3>Adjustments</h3>
        <label>
          Brightness: {brightness}%
          <input
            type="range"
            min="0"
            max="200"
            value={brightness}
            onChange={(e) => {
              e.stopPropagation();
              onBrightnessChange(parseInt(e.target.value));
            }}
            disabled={!imageUrl}
            style={{ width: "150px" }}
          />
        </label>
        <label>
          Contrast: {contrast}%
          <input
            type="range"
            min="0"
            max="200"
            value={contrast}
            onChange={(e) => {
              e.stopPropagation();
              onContrastChange(parseInt(e.target.value));
            }}
            disabled={!imageUrl}
            style={{ width: "150px" }}
          />
        </label>
        <label>
          Saturation: {saturation}%
          <input
            type="range"
            min="0"
            max="200"
            value={saturation}
            onChange={(e) => {
              e.stopPropagation();
              onSaturationChange(parseInt(e.target.value));
            }}
            disabled={!imageUrl}
            style={{ width: "150px" }}
          />
        </label>
        <button
          onClick={handleSafeClick(onApplyAdjustments)}
          disabled={
            !imageUrl ||
            (brightness === 100 && contrast === 100 && saturation === 100)
          }
          style={{ width: "100%", marginTop: "8px" }}
        >
          ✓ Apply Adjustments
        </button>
      </div>

      <div className="toolbar-section">
        <h3>Filters</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5px",
          }}
        >
          <button
            onClick={handleSafeClick(() => onApplyFilter("none"))}
            disabled={!imageUrl}
          >
            Normal
          </button>
          <button
            onClick={handleSafeClick(() => onApplyFilter("grayscale"))}
            disabled={!imageUrl}
          >
            🎨 Grayscale
          </button>
          <button
            onClick={handleSafeClick(() => onApplyFilter("sepia"))}
            disabled={!imageUrl}
          >
            🟤 Sepia
          </button>
          <button
            onClick={handleSafeClick(() => onApplyFilter("invert"))}
            disabled={!imageUrl}
          >
            ⬛ Invert
          </button>
          <button
            onClick={handleSafeClick(() => onApplyFilter("blur"))}
            disabled={!imageUrl}
          >
            🌫️ Blur
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <h3>Drawing</h3>
        <button
          onClick={handleSafeClick(onToggleDrawing)}
          disabled={!imageUrl}
          className={isDrawing ? "active" : ""}
        >
          ✏️ {isDrawing ? "Drawing ON" : "Drawing OFF"}
        </button>
        <label>
          Color:
          <input
            type="color"
            value={drawColor}
            onChange={(e) => {
              e.stopPropagation();
              onDrawColorChange(e.target.value);
            }}
            disabled={!imageUrl}
            style={{ width: "50px", cursor: "pointer" }}
          />
        </label>
        <label>
          Size: {drawSize}px
          <input
            type="range"
            min="1"
            max="50"
            value={drawSize}
            onChange={(e) => {
              e.stopPropagation();
              onDrawSizeChange(parseInt(e.target.value));
            }}
            disabled={!imageUrl}
            style={{ width: "100px" }}
          />
        </label>
      </div>

      <div className="toolbar-section">
        <h3>Text</h3>
        <button onClick={handleAddTextClick} disabled={!imageUrl}>
          📝 Add Text
        </button>
      </div>

      {showTextDialog && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#fff",
            border: "2px solid #333",
            padding: "20px",
            borderRadius: "8px",
            zIndex: 1000,
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            minWidth: "300px",
          }}
        >
          <h4>Add Text</h4>
          <div style={{ marginBottom: "10px" }}>
            <label>
              Text:
              <input
                type="text"
                value={textInput}
                onChange={(e) => {
                  e.stopPropagation();
                  setTextInput(e.target.value);
                }}
                placeholder="Enter text..."
                style={{ width: "100%", marginTop: "5px", padding: "5px" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label>
              Size: {textSize}px
              <input
                type="range"
                min="12"
                max="72"
                value={textSize}
                onChange={(e) => {
                  e.stopPropagation();
                  setTextSize(parseInt(e.target.value));
                }}
                style={{ width: "100%", marginTop: "5px" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label>
              Color:
              <input
                type="color"
                value={textColor}
                onChange={(e) => {
                  e.stopPropagation();
                  setTextColor(e.target.value);
                }}
                style={{ width: "50px", marginTop: "5px", cursor: "pointer" }}
              />
            </label>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={handleTextConfirm} style={{ flex: 1 }}>
              Add
            </button>
            <button onClick={handleTextCancel} style={{ flex: 1 }}>
              Cancel
            </button>
          </div>
          <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
            Click "Add" then click on the image where you want to place the text
          </p>
        </div>
      )}

      {showTextDialog && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 999,
          }}
          onClick={handleTextCancel}
        />
      )}
    </div>
  );
}
