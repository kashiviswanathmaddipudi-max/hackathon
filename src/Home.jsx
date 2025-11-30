import React from "react";

export default function Home({ showSection }) {
  return (
    <div className="container section active">
      <div className="hero">
        <h1>Find Your Next Adventure</h1>
        <p>Book homestays and discover local tourism gems.</p>
        <button className="btn-primary" onClick={() => showSection("login")}>
          Get Started
        </button>
      </div>

      <h2>Featured Stays</h2>

      <div className="grid">
        <div className="card">
          <img src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600" />
          <div className="card-content">
            <h4>Hillside Retreat</h4>
            <p>Perfect for hiking enthusiasts.</p>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600" />
          <div className="card-content">
            <h4>River Villa</h4>
            <p>Relax by the water.</p>
          </div>
        </div>
      </div>
    </div>
  );
}