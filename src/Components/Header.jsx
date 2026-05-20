import React from "react";
import { useNavigate } from "react-router-dom";

const Header = ({ cartCount }) => {
  const navigate = useNavigate();

  const handleNavigationToProduct = () => {
    navigate("/");
  };

  const handleCartNavigation = () => {
    navigate("/cart");
  };

  return (
    <div style={styles.header}>
      {/* Left Side - Logo */}
      <h2 style={styles.logo} onClick={handleNavigationToProduct}>
        Ecommerce
      </h2>

      {/* Right Side - Cart Button */}
      <button style={styles.cartButton} onClick={handleCartNavigation}>
        🛒 Cart ({cartCount})
      </button>
    </div>
  );
};

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between", // pushes left & right
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    margin: 0,
    fontWeight: "bold",
    color: "#2c3e50",
    cursor: "pointer",
  },
  cartButton: {
    padding: "8px 16px",
    backgroundColor: "#2c3e50",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
  },
};

export default Header;