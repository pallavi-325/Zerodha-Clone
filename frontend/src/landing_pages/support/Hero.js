import React from "react";

function Hero() {
  return (
    <section className="bg-light py-5">
      <div className="container" style={{ maxWidth: "1200px" }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold m-0 text-muted">Support Portal</h1>

          <button
            className="btn text-white fw-medium px-4 py-3"
            style={{
              backgroundColor: "#1f7ae0",
              borderRadius: "6px",
              fontSize: "18px",
            }}
          >
            My tickets
          </button>
        </div>

        <div className="d-flex align-items-center shadow-sm bg-white rounded-3 border border-light p-4" style={{ height: "80px" }}>
          <i className="bi bi-search me-3 fs-5"></i>

          <input
            type="text"
            className="form-control border-0 shadow-none fs-5"
            placeholder="Eg: How do I open my account, How do I activate F&O..."
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
