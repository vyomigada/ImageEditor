import { useState, useEffect, useRef } from "react";
import Navigation from "./Navigation";
import EditorPage from "./EditorPage";
import AnalyticsPage from "./AnalyticsPage";
import HelpPage from "./HelpPage";
import "./App.css";

// Key for localStorage
const STORAGE_KEY = "imageEditor_data";

export default function App() {
  // ================================
  // Page Navigation
  // ================================
  const [currentPage, setCurrentPage] = useState("editor");

  // ================================
  // State Management
  // ================================

  // Image and Canvas State
  const [imageUrl, setImageUrl] = useState(null);
  const [currentImageData, setCurrentImageData] = useState(null);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [filterType, setFilterType] = useState("none");
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawColor, setDrawColor] = useState("#000000");
  const [drawSize, setDrawSize] = useState(3);
  const [textOverlay, setTextOverlay] = useState("");
  const [textPositionMode, setTextPositionMode] = useState(false);

  // Undo/Redo History
  const [history, setHistory] = useState([]);
  const [currentHistoryIndex, setCurrentHistoryIndex] = useState(-1);

  // Analytics
  const [analytics, setAnalytics] = useState({
    totalEdits: 0,
    toolUsage: {
      crop: 0,
      rotate: 0,
      flip: 0,
      brightness: 0,
      contrast: 0,
      saturation: 0,
      filter: 0,
      draw: 0,
      text: 0,
    },
    timeSpent: {
      crop: 0,
      rotate: 0,
      flip: 0,
      brightness: 0,
      contrast: 0,
      saturation: 0,
      filter: 0,
      draw: 0,
      text: 0,
    },
  });

  // Track time spent on each tool
  const activeToolRef = useRef({ tool: null, startTime: null });

  // ================================
  // Load from localStorage on mount
  // ================================

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        // Only restore analytics from localStorage
        // History is kept in memory only to avoid localStorage quota exceeded
        if (data.analytics) {
          setAnalytics(data.analytics);
        }
      } catch (error) {
        console.error("Error loading from localStorage:", error);
      }
    }
  }, []);

  // ================================
  // Save to localStorage whenever state changes
  // ================================
  // NOTE: Only saving analytics, not history/images to avoid localStorage quota exceeded
  // History is kept in memory for undo/redo during the session

  useEffect(() => {
    try {
      const dataToSave = {
        analytics,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (error) {
      console.warn("Failed to save to localStorage:", error);
      // Silently fail - don't let storage errors break the app
    }
  }, [analytics]);

  // ================================
  // Undo/Redo Logic
  // ================================

  /**
   * Save current state to history
   * - Add new state to history
   * - Remove any future states if user made a new edit after undo
   * - Update currentHistoryIndex
   */
  const saveStateToHistory = (imageData) => {
    setCurrentImageData(imageData);

    setHistory((prevHistory) => {
      // Remove future states if user made a new edit after undo
      const newHistory = prevHistory.slice(0, currentHistoryIndex + 1);

      // Add new state
      newHistory.push(imageData);

      return newHistory;
    });

    // Update index to point to the new state
    setCurrentHistoryIndex((prevIndex) => prevIndex + 1);

    // Increment total edits
    setAnalytics((prev) => ({
      ...prev,
      totalEdits: prev.totalEdits + 1,
    }));
  };

  /**
   * Undo - move back in history
   */
  const handleUndo = () => {
    if (currentHistoryIndex > 0) {
      const newIndex = currentHistoryIndex - 1;
      setCurrentHistoryIndex(newIndex);
      setCurrentImageData(history[newIndex]);
    }
  };

  /**
   * Redo - move forward in history
   */
  const handleRedo = () => {
    if (currentHistoryIndex < history.length - 1) {
      const newIndex = currentHistoryIndex + 1;
      setCurrentHistoryIndex(newIndex);
      setCurrentImageData(history[newIndex]);
    }
  };

  // Keyboard shortcuts for Undo/Redo
  useEffect(() => {
    const handleKeyPress = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        handleUndo();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentHistoryIndex, history]);

  // ================================
  // Analytics Tracking
  // ================================

  /**
   * Track tool usage and time spent
   */
  const trackToolUsage = (toolName) => {
    // If there was a previous tool, calculate time spent
    if (
      activeToolRef.current.tool &&
      activeToolRef.current.startTime &&
      activeToolRef.current.tool !== toolName
    ) {
      const timeSpent = Math.floor(
        (Date.now() - activeToolRef.current.startTime) / 1000,
      );
      setAnalytics((prev) => ({
        ...prev,
        timeSpent: {
          ...prev.timeSpent,
          [activeToolRef.current.tool]:
            (prev.timeSpent[activeToolRef.current.tool] || 0) + timeSpent,
        },
      }));
    }

    // Update active tool
    activeToolRef.current.tool = toolName;
    activeToolRef.current.startTime = Date.now();

    // Increment tool usage count
    setAnalytics((prev) => ({
      ...prev,
      toolUsage: {
        ...prev.toolUsage,
        [toolName]: (prev.toolUsage[toolName] || 0) + 1,
      },
    }));
  };

  // ================================
  // Event Handlers
  // ================================

  const handleImageUpload = (imageData) => {
    setImageUrl(imageData);
    setCurrentImageData(imageData);
    setHistory([imageData]);
    setCurrentHistoryIndex(0);
    setAnalytics((prev) => ({
      ...prev,
      totalEdits: 1,
    }));
    trackToolUsage("crop");
  };

  const handleCrop = () => {
    trackToolUsage("crop");

    if (!currentImageData) return;

    const width = prompt("Enter crop width (in pixels):", "200");
    const height = prompt("Enter crop height (in pixels):", "200");
    const x = prompt("Enter starting X position (in pixels):", "0");
    const y = prompt("Enter starting Y position (in pixels):", "0");

    if (width && height && x !== null && y !== null) {
      const canvas = document.createElement("canvas");
      const img = new Image();

      img.onload = () => {
        const cropWidth = Math.min(parseInt(width), img.width);
        const cropHeight = Math.min(parseInt(height), img.height);
        const cropX = Math.max(0, parseInt(x));
        const cropY = Math.max(0, parseInt(y));

        canvas.width = cropWidth;
        canvas.height = cropHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, -cropX, -cropY);

        const croppedImageData = canvas.toDataURL("image/png");
        saveStateToHistory(croppedImageData);
      };

      img.src = currentImageData;
    }
  };

  const handleRotate = () => {
    trackToolUsage("rotate");

    if (!currentImageData) return;

    const canvas = document.createElement("canvas");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.height;
      canvas.height = img.width;

      const ctx = canvas.getContext("2d");
      ctx.translate(canvas.width, 0);
      ctx.rotate((Math.PI / 180) * 90);
      ctx.drawImage(img, 0, 0);

      const rotatedImageData = canvas.toDataURL("image/png");
      saveStateToHistory(rotatedImageData);
    };

    img.src = currentImageData;
  };

  const handleFlip = (direction) => {
    trackToolUsage("flip");

    if (!currentImageData) return;

    const canvas = document.createElement("canvas");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");

      if (direction === "horizontal") {
        ctx.scale(-1, 1);
        ctx.drawImage(img, -canvas.width, 0);
      } else if (direction === "vertical") {
        ctx.scale(1, -1);
        ctx.drawImage(img, 0, -canvas.height);
      }

      const flippedImageData = canvas.toDataURL("image/png");
      saveStateToHistory(flippedImageData);
    };

    img.src = currentImageData;
  };

  const handleBrightnessChange = (value) => {
    trackToolUsage("brightness");
    setBrightness(value);
  };

  const handleContrastChange = (value) => {
    trackToolUsage("contrast");
    setContrast(value);
  };

  const handleSaturationChange = (value) => {
    trackToolUsage("saturation");
    setSaturation(value);
  };

  // Apply and save all adjustments to history
  const applyAdjustments = () => {
    if (brightness === 100 && contrast === 100 && saturation === 100) {
      return; // No changes
    }

    if (!currentImageData) return;

    const canvas = document.createElement("canvas");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      const brightFactor = brightness / 100;
      const contrastFactor = (contrast / 100) * 2 - 1;
      const saturationFactor = saturation / 100;

      for (let i = 0; i < data.length; i += 4) {
        let r = data[i];
        let g = data[i + 1];
        let b = data[i + 2];

        // Apply brightness
        r = r * brightFactor;
        g = g * brightFactor;
        b = b * brightFactor;

        // Apply contrast
        r = (r - 128) * contrastFactor + 128;
        g = (g - 128) * contrastFactor + 128;
        b = (b - 128) * contrastFactor + 128;

        // Apply saturation
        const max = Math.max(r, g, b) / 255;
        const min = Math.min(r, g, b) / 255;
        const l = (max + min) / 2;

        if (max !== min) {
          const d = max - min;
          let s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
          s = s * saturationFactor;

          let h;
          if (max === r / 255) h = ((g - b) / 255 / d + (g < b ? 6 : 0)) / 6;
          else if (max === g / 255) h = ((b - r) / 255 / d + 2) / 6;
          else h = ((r - g) / 255 / d + 4) / 6;

          const c = (1 - Math.abs(2 * l - 1)) * s;
          const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
          const m = l - c / 2;

          let [r2, g2, b2] = [0, 0, 0];
          if (h < 1 / 6) [r2, g2, b2] = [c, x, 0];
          else if (h < 2 / 6) [r2, g2, b2] = [x, c, 0];
          else if (h < 3 / 6) [r2, g2, b2] = [0, c, x];
          else if (h < 4 / 6) [r2, g2, b2] = [0, x, c];
          else if (h < 5 / 6) [r2, g2, b2] = [x, 0, c];
          else [r2, g2, b2] = [c, 0, x];

          r = (r2 + m) * 255;
          g = (g2 + m) * 255;
          b = (b2 + m) * 255;
        }

        data[i] = Math.max(0, Math.min(255, r));
        data[i + 1] = Math.max(0, Math.min(255, g));
        data[i + 2] = Math.max(0, Math.min(255, b));
      }

      ctx.putImageData(imageData, 0, 0);
      const adjustedImageData = canvas.toDataURL("image/png");
      saveStateToHistory(adjustedImageData);

      // Reset sliders after applying
      setBrightness(100);
      setContrast(100);
      setSaturation(100);
    };

    img.src = currentImageData;
  };

  const handleDrawSizeChange = (size) => {
    setDrawSize(size);
  };

  const handleApplyFilter = (filter) => {
    trackToolUsage("filter");

    if (!currentImageData) return;

    const canvas = document.createElement("canvas");
    const img = new Image();

    img.onerror = () => {
      console.error("Failed to apply filter");
    };

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      if (filter !== "none") {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          if (filter === "grayscale") {
            const gray = r * 0.299 + g * 0.587 + b * 0.114;
            data[i] = gray;
            data[i + 1] = gray;
            data[i + 2] = gray;
          } else if (filter === "sepia") {
            const gray = r * 0.299 + g * 0.587 + b * 0.114;
            data[i] = Math.min(255, gray + 100);
            data[i + 1] = Math.min(255, gray + 50);
            data[i + 2] = gray;
          }
        }
        ctx.putImageData(imageData, 0, 0);
      }

      const filteredImageData = canvas.toDataURL("image/png");
      saveStateToHistory(filteredImageData);
    };

    img.src = currentImageData;
  };

  const handleToggleDrawing = () => {
    trackToolUsage("draw");
    setIsDrawing(!isDrawing);
  };

  const handleDrawColorChange = (color) => {
    setDrawColor(color);
  };

  const handleAddText = (text, size = 24, color = "#FFFFFF") => {
    trackToolUsage("text");

    if (currentImageData) {
      const canvas = document.createElement("canvas");
      const img = new Image();

      img.onerror = () => {
        console.error("Failed to add text");
      };

      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        ctx.font = `bold ${size}px Arial`;
        ctx.fillStyle = color;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2;
        ctx.strokeText(text, 20, 40);
        ctx.fillText(text, 20, 40);

        const imageWithText = canvas.toDataURL("image/png");
        saveStateToHistory(imageWithText);
      };

      img.src = currentImageData;
    }
  };

  // ================================
  // Page Navigation Handler
  // ================================
  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  // ================================
  // Render
  // ================================

  return (
    <div className="app-container">
      <Navigation
        currentPage={currentPage}
        onNavigate={handleNavigate}
        analytics={analytics}
      />

      <main className="page-container">
        {currentPage === "editor" && (
          <EditorPage
            imageUrl={imageUrl}
            currentImageData={currentImageData}
            brightness={brightness}
            contrast={contrast}
            saturation={saturation}
            filterType={filterType}
            isDrawing={isDrawing}
            drawColor={drawColor}
            drawSize={drawSize}
            textOverlay={textOverlay}
            history={history}
            currentHistoryIndex={currentHistoryIndex}
            onImageUpload={handleImageUpload}
            onCrop={handleCrop}
            onRotate={handleRotate}
            onFlip={handleFlip}
            onBrightnessChange={handleBrightnessChange}
            onContrastChange={handleContrastChange}
            onSaturationChange={handleSaturationChange}
            onApplyAdjustments={applyAdjustments}
            onApplyFilter={handleApplyFilter}
            onToggleDrawing={handleToggleDrawing}
            onDrawColorChange={handleDrawColorChange}
            onDrawSizeChange={handleDrawSizeChange}
            onAddText={handleAddText}
            onSaveState={saveStateToHistory}
            onUndo={handleUndo}
            onRedo={handleRedo}
          />
        )}

        {currentPage === "analytics" && <AnalyticsPage analytics={analytics} />}

        {currentPage === "about" && <HelpPage />}
      </main>
    </div>
  );
}
