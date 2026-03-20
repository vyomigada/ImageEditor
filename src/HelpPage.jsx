import "./HelpPage.css";

export default function HelpPage() {
  return (
    <div className="help-page">
      <div className="help-container">
        <div className="help-content">
          <h1>🎨 Image Editor Help & Documentation</h1>

          <section className="help-section">
            <h2>Getting Started</h2>
            <p>
              Welcome to the React Image Editor! This is a fully-featured image
              editing application built with React and Canvas API. Here's how to
              get started:
            </p>
            <ol>
              <li>
                Go to the <strong>Editor</strong> page
              </li>
              <li>
                Click <strong>📁 Upload Image</strong> to select an image from
                your computer
              </li>
              <li>Use the tools to edit your image</li>
              <li>
                View your editing statistics in the <strong>Analytics</strong>{" "}
                page
              </li>
            </ol>
          </section>

          <section className="help-section">
            <h2>🛠️ Available Tools</h2>

            <div className="tool-card">
              <h3>📁 Upload Image</h3>
              <p>Select an image file from your computer to start editing.</p>
            </div>

            <div className="tool-card">
              <h3>🔄 Rotate</h3>
              <p>
                Rotate your image 90 degrees clockwise. Each click adds another
                90-degree rotation.
              </p>
            </div>

            <div className="tool-card">
              <h3>✂️ Crop</h3>
              <p>
                Crop your image to a specific region. Currently shows a
                placeholder - you can implement custom crop logic by drawing on
                the canvas.
              </p>
            </div>

            <div className="tool-card">
              <h3>☀️ Brightness</h3>
              <p>
                Adjust the image brightness from 0% (black) to 200% (very
                bright). Default is 100%.
              </p>
            </div>

            <div className="tool-card">
              <h3>🎚️ Contrast</h3>
              <p>
                Adjust the image contrast from 0% (gray) to 200% (high
                contrast). Default is 100%.
              </p>
            </div>

            <div className="tool-card">
              <h3>🎨 Filters</h3>
              <ul>
                <li>
                  <strong>Normal:</strong> Remove all filters
                </li>
                <li>
                  <strong>Grayscale:</strong> Convert to grayscale (black &
                  white)
                </li>
                <li>
                  <strong>Sepia:</strong> Apply a vintage sepia tone
                </li>
              </ul>
            </div>

            <div className="tool-card">
              <h3>✏️ Freehand Drawing</h3>
              <p>
                Toggle drawing mode to draw on the image with a brush. Select a
                color and click the canvas to draw. Each stroke is saved to
                history.
              </p>
              <p>
                <strong>How to use:</strong>
              </p>
              <ul>
                <li>Click the "Drawing" button to enable drawing mode</li>
                <li>Choose a color with the color picker</li>
                <li>Click and drag on the canvas to draw</li>
                <li>Each draw action is automatically saved</li>
              </ul>
            </div>

            <div className="tool-card">
              <h3>📝 Text Overlay</h3>
              <p>
                Add text to your image. When you click "Add Text", you'll be
                prompted to enter the text. The text appears in white with a
                black border at the top-left of the image.
              </p>
            </div>
          </section>

          <section className="help-section">
            <h2>⏮️ Undo & Redo</h2>
            <p>
              Every edit you make is saved to the history. You can undo and redo
              your changes using:
            </p>
            <ul className="shortcuts-list">
              <li>
                <kbd>Ctrl + Z</kbd> (Windows/Linux) or <kbd>Cmd + Z</kbd> (Mac)
                to <strong>Undo</strong>
              </li>
              <li>
                <kbd>Ctrl + Y</kbd> (Windows/Linux) or <kbd>Cmd + Y</kbd> (Mac)
                to <strong>Redo</strong>
              </li>
              <li>Or use the Undo/Redo buttons in the editor</li>
            </ul>
            <p className="note">
              <strong>Note:</strong> If you make a new edit after undoing, all
              future states are cleared to prevent branching history.
            </p>
          </section>

          <section className="help-section">
            <h2>💾 Local Storage & Auto-Save</h2>
            <p>
              All your work is automatically saved to your browser's local
              storage, including:
            </p>
            <ul>
              <li>Your complete edit history</li>
              <li>Current position in the history</li>
              <li>All analytics data</li>
            </ul>
            <p>
              When you close the tab and come back later, all your work will be
              restored automatically.
            </p>
          </section>

          <section className="help-section">
            <h2>📊 Analytics Dashboard</h2>
            <p>
              Track your editing habits and tool usage. The analytics page
              shows:
            </p>
            <ul>
              <li>
                <strong>Total Edits:</strong> Total number of edits made
              </li>
              <li>
                <strong>Most Used Tool:</strong> Which tool you use most
                frequently
              </li>
              <li>
                <strong>Total Tool Usage:</strong> Combined usage count of all
                tools
              </li>
              <li>
                <strong>Total Time Spent:</strong> How much time you've spent
                editing
              </li>
              <li>
                <strong>Tool Usage Chart:</strong> Bar chart showing usage count
                per tool
              </li>
              <li>
                <strong>Time Spent Chart:</strong> Pie chart showing time
                distribution per tool
              </li>
              <li>
                <strong>Detailed Table:</strong> Breakdown of each tool's usage
                and time
              </li>
            </ul>
          </section>

          <section className="help-section">
            <h2>🎮 Tips & Tricks</h2>
            <ul>
              <li>
                <strong>Multiple edits:</strong> Combine multiple tools for
                creative effects. Apply a filter, then adjust brightness and
                contrast.
              </li>
              <li>
                <strong>Drawing with text:</strong> Add text first, then draw
                over it for creative overlays.
              </li>
              <li>
                <strong>Non-destructive editing:</strong> All edits are saved in
                history. Feel free to experiment!
              </li>
              <li>
                <strong>Performance:</strong> Large images may cause slight lag
                when drawing. Consider optimizing image size.
              </li>
              <li>
                <strong>Clear data:</strong> Click the 🗑️ button in the
                navigation to clear all saved data and start fresh.
              </li>
            </ul>
          </section>

          <section className="help-section">
            <h2>🐛 Troubleshooting</h2>

            <div className="trouble-card">
              <h4>❓ Image won't load</h4>
              <p>
                Make sure your browser supports the image format (JPG, PNG, GIF,
                WebP).
              </p>
            </div>

            <div className="trouble-card">
              <h4>❓ Drawing not showing up</h4>
              <p>
                Make sure you've clicked the "Drawing" button to enable drawing
                mode. The "Drawing ON" button should be highlighted.
              </p>
            </div>

            <div className="trouble-card">
              <h4>❓ Data not saving</h4>
              <p>
                Check if local storage is enabled in your browser settings. Some
                private browsing modes disable local storage.
              </p>
            </div>

            <div className="trouble-card">
              <h4>❓ Want to start fresh?</h4>
              <p>
                Click the 🗑️ trash icon in the navigation bar to clear all data
                and history.
              </p>
            </div>
          </section>

          <section className="help-section">
            <h2>💡 About This App</h2>
            <p>
              <strong>React Image Editor</strong> is a showcase of modern React
              development techniques, including:
            </p>
            <ul>
              <li>React Hooks (useState, useEffect, useRef)</li>
              <li>Canvas API for image manipulation</li>
              <li>Local Storage for persistence</li>
              <li>Undo/Redo history management</li>
              <li>Analytics tracking and visualization with Recharts</li>
              <li>Responsive design for mobile and desktop</li>
            </ul>
          </section>

          <footer className="help-footer">
            <p>Built with React • Canvas API • Recharts</p>
            <p>
              © 2024 React Image Editor • All tools work with your browser's
              built-in capabilities
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
