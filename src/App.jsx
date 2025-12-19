import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

const App = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `https://picsum.photos/v2/list?page=${page}&limit=12`
      );
      setData(data);
    } catch (err) {
      console.error("Error fetching images", err);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        📸 Photo Gallery
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="h-48 rounded-xl bg-zinc-800 animate-pulse"
              />
            ))
          : data.map((item) => (
              <ImageCard key={item.id} item={item} />
            ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-6 mt-8">
        <button
          disabled={page === 1 || loading}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 bg-amber-400 text-black rounded disabled:opacity-40 active:scale-95"
        >
          Prev
        </button>

        <span className="font-semibold">Page {page}</span>

        <button
          disabled={loading}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-amber-400 text-black rounded disabled:opacity-40 active:scale-95"
        >
          Next
        </button>
      </div>
    </div>
  );
};

/* ---------- IMAGE CARD (inside same file) ---------- */

const ImageCard = ({ item }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      className="group relative h-48 rounded-xl overflow-hidden bg-zinc-800"
    >
      {/* Skeleton */}
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-zinc-700" />
      )}

      <img
        src={item.download_url}
        alt={item.author}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-500
        ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition" />

      {/* Author */}
      <div className="absolute bottom-2 left-2 right-2 text-sm font-semibold truncate">
        {item.author}
      </div>
    </a>
  );
};

export default App;
