import React from "react";

const StarRating = ({ rating }) => {
  if (!rating || typeof rating.rate !== "number") return null;

  const rate = Math.min(5, Math.max(0, rating.rate)); // Clamp between 0-5

  const fullStars = Math.floor(rate);
  const hasHalfStar = rate % 1 >= 0.5;
  const emptyStars = Math.max(0, 5 - fullStars - (hasHalfStar ? 1 : 0));

  return (
    <div style={styles.container}>
      {[...Array(fullStars)].map((_, i) => (
        <span key={`full-${i}`} style={styles.star}>★</span>
      ))}

      {hasHalfStar && <span style={styles.star}>★</span>}

      {[...Array(emptyStars)].map((_, i) => (
        <span key={`empty-${i}`} style={styles.emptyStar}>★</span>
      ))}

      <span style={styles.text}>
        ({rate} | {rating.count})
      </span>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    marginTop: "5px",
  },
  star: {
    color: "#f5c518",
    fontSize: "16px",
  },
  emptyStar: {
    color: "#ccc",
    fontSize: "16px",
  },
  text: {
    fontSize: "12px",
    color: "gray",
  },
};

export default StarRating;