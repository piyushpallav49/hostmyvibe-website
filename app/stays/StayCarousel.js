"use client";

import { useState, useRef } from "react";

export default function StayCarousel({ images, name }) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);
  const total = images.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -40) next();
    else if (dx > 40) prev();
    touchStartX.current = null;
  };

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#f0f0f0",
        marginBottom: 18,
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* ── Sliding image track ── */}
      <div
        style={{
          display: "flex",
          transform: `translateX(-${current * 100}%)`,
          transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${name} — view ${i + 1}`}
            style={{
              minWidth: "100%",
              aspectRatio: "16/10",
              objectFit: "cover",
              display: "block",
            }}
          />
        ))}
      </div>

      {/* ── Dot indicators ── */}
      {total > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 5,
            pointerEvents: "none",
          }}
        >
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? 20 : 6,
                height: 6,
                borderRadius: 999,
                backgroundColor:
                  i === current ? "#ffffff" : "rgba(255,255,255,0.5)",
                border: "none",
                padding: 0,
                cursor: "pointer",
                pointerEvents: "auto",
                transition: "width 0.25s ease, background-color 0.25s ease",
              }}
            />
          ))}
        </div>
      )}

      {/* ── Left / right tap zones ── */}
      {total > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous image"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: "35%",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          />
          <button
            onClick={next}
            aria-label="Next image"
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "35%",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          />
        </>
      )}
    </div>
  );
}
