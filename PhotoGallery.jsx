import { useState } from "react";
import "./PhotoGallery.css";

const PhotoGallery = () => {
  // STORE ALL PHOTOS
  const [photos, setPhotos] = useState([
    {
      id: 1,
      title: "Mountain View",
      imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    },
    {
      id: 2,
      title: "Beautiful Beach",
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      id: 3,
      title: "Green Forest",
      imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b",
    },
    {
      id: 4,
      title: "Flower Garden",
      imageUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
    },
  ]);

  // STORE FAVORITE PHOTO IDs
  const [favorites, setFavorites] = useState([]);

  // STORE SEARCH TEXT
  const [search, setSearch] = useState("");

  const [newTitle, setNewTitle] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // CONTROL ADD PHOTO FORM
  const [showForm, setShowForm] = useState(false);

  const filteredPhotos = photos.filter((photo) => {
    const matchesSearch = photo.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      activeFilter === "all" || favorites.includes(photo.id);

    return matchesSearch && matchesFilter;
  });

  const addPhoto = () => {
    if (newTitle.trim() === "" || newImageUrl.trim() === "") {
      alert("Please enter both title and image URL");
      return;
    }

    const newPhoto = {
      id: Date.now(),
      title: newTitle,
      imageUrl: newImageUrl,
    };

    setPhotos([...photos, newPhoto]);
    setNewTitle("");
    setNewImageUrl("");
    setShowForm(false);
  };

  const deletePhoto = (id) => {
    const updatedPhotos = photos.filter((photo) => photo.id !== id);
    setPhotos(updatedPhotos);
    setFavorites(favorites.filter((favId) => favId !== id));
  };

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="photo-container">
      <h1>My Photo Library</h1>
      <p>Organize and manage your favorite memories.</p>

      <div className="photo-count">Total Photos: {photos.length}</div>

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel" : "+ Add Photo"}
      </button>

      {showForm && (
        <div className="photo-form">
          <input
            type="text"
            placeholder="Enter photo title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter image URL"
            value={newImageUrl}
            onChange={(e) => setNewImageUrl(e.target.value)}
          />

          <button onClick={addPhoto}>Save Photo</button>
        </div>
      )}

      <input
        type="text"
        placeholder="Search photos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-buttons">
        <button onClick={() => setActiveFilter("all")}>All Photos</button>
        <button onClick={() => setActiveFilter("favorites")}>
          Favorites ❤️
        </button>
      </div>

      <div className="photo-grid">
        {filteredPhotos.map((photo) => (
          <div className="photo-card" key={photo.id}>
            <img src={photo.imageUrl} alt={photo.title} />
            <h3>{photo.title}</h3>
            <button onClick={() => deletePhoto(photo.id)}>Delete</button>
            <button
              className="favorite-btn"
              onClick={() => toggleFavorite(photo.id)}
            >
              {favorites.includes(photo.id) ? "❤️" : "🤍"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoGallery;