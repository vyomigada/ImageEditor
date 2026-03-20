import "./Navigation.css";

export default function Navigation({ currentPage, onNavigate, analytics }) {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo">
          <span>🎨</span>
          <h1>Image Editor</h1>
        </div>

        <ul className="nav-menu">
          <li>
            <button
              className={`nav-link ${currentPage === "editor" ? "active" : ""}`}
              onClick={() => onNavigate("editor")}
              title="Edit images with various tools"
            >
              ✏️ Editor
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentPage === "analytics" ? "active" : ""}`}
              onClick={() => onNavigate("analytics")}
              title="View analytics and usage statistics"
            >
              📊 Analytics
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentPage === "about" ? "active" : ""}`}
              onClick={() => onNavigate("about")}
              title="About and help"
            >
              ℹ️ Help
            </button>
          </li>
        </ul>

        <div className="nav-stats">
          <div className="quick-stat">
            <span className="stat-label">Edits:</span>
            <span className="stat-value">{analytics.totalEdits}</span>
          </div>
          <button
            className="clear-btn"
            onClick={() => {
              if (
                confirm("Clear all data and history? This cannot be undone.")
              ) {
                localStorage.removeItem("imageEditor_data");
                window.location.reload();
              }
            }}
            title="Clear all saved data"
          >
            🗑️
          </button>
        </div>
      </div>
    </nav>
  );
}
