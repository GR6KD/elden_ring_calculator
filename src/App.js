import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ItemList from "./components/ItemList";
import ProgressChart from "./components/ProgressChart";
import { fetchItems } from "./services/eldenRingApi";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadItems() {
      try {
        setLoading(true);
        setError("");

        const apiItems = await fetchItems();

        const formattedItems = apiItems.map((item) => ({
          id: item.id,
          name: item.name || "Unknown Item",
          description: item.description || "No description available.",
          image: item.image || "",
          type: item.type || "Unknown Type",
          collected: false,
        }));

        setItems(formattedItems);
      } catch (err) {
        setError("Failed to load Elden Ring items.");
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [items, searchTerm]);

  const collectedCount = items.filter((item) => item.collected).length;

  function markCollected() {
    if (selectedItemId === null) return;

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === selectedItemId ? { ...item, collected: true } : item
      )
    );
  }

  function markUncollected() {
    if (selectedItemId === null) return;

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === selectedItemId ? { ...item, collected: false } : item
      )
    );
  }

  function resetCollection() {
    setItems((prevItems) =>
      prevItems.map((item) => ({ ...item, collected: false }))
    );
    setSelectedItemId(null);
  }

  return (
    <div className="App">

      <Header />

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {loading && <p className="message">Loading items...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && !error && (
        <>
          <ProgressChart
            collectedCount={collectedCount}
            totalItems={items.length}
          />
          
          <ItemList
            items={filteredItems}
            selectedItemId={selectedItemId}
            setSelectedItemId={setSelectedItemId}
            onMarkCollected={markCollected}
            onMarkUncollected={markUncollected}
            onResetCollection={resetCollection}
          />
        </>
      )}
    </div>
  );
}

export default App;
