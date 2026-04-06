import React from "react";
import ItemCard from "./ItemCard";

function ItemList({
  items,
  selectedItemId,
  setSelectedItemId,
  onMarkCollected,
  onMarkUncollected,
  onResetCollection,
}) {
  return (
    <div className="section-box">
      <h2>Item List</h2>

      <div className="button-group">
        <button onClick={onMarkCollected}>Mark Collected</button>
        <button onClick={onMarkUncollected}>Mark Uncollected</button>
        <button onClick={onResetCollection}>Reset Collection</button>
      </div>

      <p className="small-text">
        Click an item card first, then use the buttons above.
      </p>

      {items.length === 0 ? (
        <p className="message">No items found.</p>
      ) : (
        <div className="item-grid">
          {items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              isSelected={selectedItemId === item.id}
              onSelect={() => setSelectedItemId(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemList;
