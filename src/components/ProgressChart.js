import React from "react";

function ProgressChart({ collectedCount, totalItems }) {
  const percentCollected =
    totalItems === 0 ? 0 : (collectedCount / totalItems) * 100;

  const percentRemaining = 100 - percentCollected;

  return (
    <div className="section-box">
      <h2>Collection Progress</h2>

      <p>
        Collected {collectedCount} / {totalItems}
      </p>

      <div className="progress-bar">
        <div
          className="collected"
          style={{ width: `${percentCollected}%` }}
        ></div>

        <div
          className="remaining"
          style={{ width: `${percentRemaining}%` }}
        ></div>
      </div>

      <p className="small-text">
        Red = Collected (Health) | Blue = Remaining (Mana)
      </p>
    </div>
  );
}

export default ProgressChart;
