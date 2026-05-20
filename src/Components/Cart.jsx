import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const Cart = () => {
  const location = useLocation();
  const { product, quantity: initialQuantity } = location.state || {};

  const [quantity, setQuantity] = useState(initialQuantity || 1);

  if (!product)
    return <h2 style={{ textAlign: "center" }}>Your cart is empty</h2>;

  const increment = () => {
    setQuantity((prev) => prev + 1);
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ textAlign: "center" }}>Cart Page</h2>

        <div style={styles.content}>
          <img src={product.image} alt={product.title} style={styles.image} />

          <div>
            <h3>{product.title}</h3>
            <p>Price: ${product.price}</p>

            {/* Quantity Section */}
            <div style={styles.qtyContainer}>
              <button onClick={decrement} style={styles.qtyBtn}>-</button>
              <span style={styles.qtyText}>{quantity}</span>
              <button onClick={increment} style={styles.qtyBtn}>+</button>
            </div>

            <h4>Total: ${(product.price * quantity).toFixed(2)}</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "40px",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
  },
  card: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "800px",
  },
  content: {
    display: "flex",
    gap: "40px",
    alignItems: "center",
    marginTop: "20px",
  },
  image: {
    width: "200px",
    objectFit: "contain",
  },
  qtyContainer: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    margin: "10px 0",
  },
  qtyBtn: {
    padding: "6px 14px",
    fontSize: "18px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "1px solid #ccc",
    backgroundColor: "#eee",
  },
  qtyText: {
    fontSize: "18px",
    fontWeight: "bold",
  },
};

export default Cart;