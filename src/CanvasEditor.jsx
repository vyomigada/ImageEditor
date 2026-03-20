import { useRef, useEffect, useState } from "react";

export default function CanvasEditor({
  imageUrl,
  onSaveState,
  currentImageData,
  brightness = 100,
  contrast = 100,
  saturation = 100,
  filterType = "none",
  isDrawing: isDrawingActive,
  drawColor = "#000000",
  drawSize = 3,
  textOverlay = "",
}) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastX, setLastX] = useState(0);
  const [lastY, setLastY] = useState(0);

  // Render canvas with current filters and image
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const sourceImage = currentImageData || imageUrl;

    if (!sourceImage) return;

    const img = new Image();

    img.onerror = () => {
      console.error("Failed to load image for canvas");
    };

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw image
      ctx.drawImage(img, 0, 0);

      // Always apply live adjustments (brightness, contrast, saturation, filter)
      // These are live previews until user clicks "Apply Adjustments"
      applyBrightnessContrast(ctx, canvas, brightness, contrast, saturation);
      applyFilter(ctx, canvas, filterType);

      // Apply text overlay
      if (textOverlay) {
        ctx.font = "bold 24px Arial";
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2;
        ctx.strokeText(textOverlay, 20, 40);
        ctx.fillText(textOverlay, 20, 40);
      }
    };
    img.src = sourceImage;
  }, [
    imageUrl,
    currentImageData,
    brightness,
    contrast,
    saturation,
    filterType,
    textOverlay,
  ]);

  // Apply brightness, contrast, and saturation using ImageData
  const applyBrightnessContrast = (
    ctx,
    canvas,
    brightness,
    contrast,
    saturation,
  ) => {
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

      // Apply saturation (convert to HSL, adjust saturation, convert back)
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

        // Convert back to RGB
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
  };

  // Apply filters (grayscale, sepia, invert, blur)
  const applyFilter = (ctx, canvas, filter) => {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    if (filter === "grayscale") {
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const gray = r * 0.299 + g * 0.587 + b * 0.114;
        data[i] = gray;
        data[i + 1] = gray;
        data[i + 2] = gray;
      }
      ctx.putImageData(imageData, 0, 0);
    } else if (filter === "sepia") {
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const gray = r * 0.299 + g * 0.587 + b * 0.114;
        data[i] = Math.min(255, gray + 100);
        data[i + 1] = Math.min(255, gray + 50);
        data[i + 2] = gray;
      }
      ctx.putImageData(imageData, 0, 0);
    } else if (filter === "invert") {
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i];
        data[i + 1] = 255 - data[i + 1];
        data[i + 2] = 255 - data[i + 2];
      }
      ctx.putImageData(imageData, 0, 0);
    } else if (filter === "blur") {
      // Simple box blur
      const blurAmount = 3;
      const width = canvas.width;
      const height = canvas.height;

      for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
          let r = 0,
            g = 0,
            b = 0,
            count = 0;

          for (let dx = -blurAmount; dx <= blurAmount; dx++) {
            for (let dy = -blurAmount; dy <= blurAmount; dy++) {
              const px = Math.max(0, Math.min(width - 1, x + dx));
              const py = Math.max(0, Math.min(height - 1, y + dy));
              const idx = (py * width + px) * 4;

              r += data[idx];
              g += data[idx + 1];
              b += data[idx + 2];
              count++;
            }
          }

          const idx = (y * width + x) * 4;
          data[idx] = r / count;
          data[idx + 1] = g / count;
          data[idx + 2] = b / count;
        }
      }

      ctx.putImageData(imageData, 0, 0);
    }
  };

  // Handle freehand drawing
  const handleMouseDown = (e) => {
    if (!isDrawingActive) return;

    const rect = canvasRef.current.getBoundingClientRect();
    setLastX(e.clientX - rect.left);
    setLastY(e.clientY - rect.top);
    setIsDrawing(true);
  };

  const handleMouseMove = (e) => {
    if (!isDrawing || !isDrawingActive) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    ctx.strokeStyle = drawColor;
    ctx.lineWidth = drawSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();

    setLastX(currentX);
    setLastY(currentY);
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    // Save state after drawing
    if (canvasRef.current) {
      const imageData = canvasRef.current.toDataURL("image/png");
      onSaveState(imageData);
    }
  };

  const handleMouseLeave = () => {
    setIsDrawing(false);
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      style={{
        border: "2px solid #333",
        cursor: isDrawingActive ? "crosshair" : "default",
        maxWidth: "100%",
        height: "auto",
        backgroundColor: "#f0f0f0",
      }}
    />
  );
}
