import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cart from "./Cart";
import StarRating from "./StarRating";
const ProductsList  = ({ products }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const navigate = useNavigate();

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category))
  ];

  // ✅ Final category (button or dropdown)
  const activeCategory =
    filterCategory !== "All" ? filterCategory : selectedCategory;

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

        const handleProductClick = (product) => {
       navigate(`/product/${product.id}`);
        }
  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Products</h2>

      {/* ✅ Dropdown Filter */}
      <div style={{ marginBottom: "20px" }}>
        <select
          value={filterCategory}
          onChange={(e) => {
            setFilterCategory(e.target.value);
            setSelectedCategory("All"); // reset buttons
          }}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "30px"
        }}
      >
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => {
              setSelectedCategory(category);
              setFilterCategory("All"); // reset dropdown
            }}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              fontWeight: "500",
              backgroundColor:
                activeCategory === category ? "#222" : "#e0e0e0",
              color:
                activeCategory === category ? "#fff" : "#000",
              transition: "0.3s"
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >
        {filteredProducts.map((product) => (
          <div onClick={()=>handleProductClick(product)}
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              backgroundColor: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
                marginBottom: "10px"
              }}
            />
            <h4 style={{ fontSize: "14px", minHeight: "50px" }}>
              {product.title}
            </h4>
            <p style={{ fontWeight: "bold" }}>₹ {product.price}</p>
            <p style={{ color: "gray", fontSize: "12px" }}>
              {product.category}
            </p>
                       <StarRating rating={product.rating}/>

          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;