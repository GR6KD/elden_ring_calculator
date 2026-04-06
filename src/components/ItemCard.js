import React from "react";

function ItemCard({ item, isSelected, onSelect }) {
  return (
    <div
      className={`item-card ${item.collected ? "collected-item" : ""} ${
        isSelected ? "selected-item" : ""
      }`}
      onClick={onSelect}
    >
      <div className="image-box">
        {item.image ? (
          <img src={item.image} alt={item.name} className="item-image" />
        ) : (
          <div className="no-image">No Image</div>
        )}
      </div>

      <div className="item-info">
        <h3>{item.name}</h3>
        <p className="item-type">{item.type}</p>
        <p className="item-status">
          Status: {item.collected ? "Collected" : "Not Collected"}
        </p>
        <p className="item-description">{item.description}</p>
      </div>
    </div>
  );
}

export default ItemCard;