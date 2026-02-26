export default function RightPanel() {
  return (
    <div className="right-panel">
      {/* The main floating stats card */}
      <div className="floating-card stats-card">
        <span className="card-label">Inbox</span>
        <h2>176,18</h2>
        {/* We will add the squiggly line graph later with CSS/Images */}
        <div className="graph-placeholder"></div>
      </div>

      {/* The bottom data card */}
      <div className="floating-card data-card">
        <h3>Your data, your rules</h3>
        <p>Your data belongs to you, and our encryption ensures that.</p>
      </div>
    </div>
  );
}