import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Cart from "./Cart";
import StarRating from "./StarRating";

const ProductDetails = ({addToCart }) => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${productId}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [productId]);

  const increment = () => {
    setQuantity(quantity + 1);
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

const handleAddToCart = () => {
    addToCart(product, quantity);
  navigate("/cart", {
    state: {
      product: product,
      quantity: quantity,
    },
  });
};

  if (!product) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        {/* Product Image */}
        <div style={styles.imageContainer}>
          <img src={product.image} alt={product.title} style={styles.image} />
        </div>

        {/* Product Details */}
        <div style={styles.details}>
          <h2>{product.title}</h2>
          <p style={styles.price}>${product.price}</p>
          <p style={styles.description}>{product.description}</p>

    
               <StarRating rating={product.rating}/>

          {/* Add to Cart Button */}
          <button onClick={handleAddToCart} style={styles.cartBtn}>
            Add to Cart
          </button>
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
    display: "flex",
    gap: "40px",
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    maxWidth: "900px",
    width: "100%",
  },
  imageContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "300px",
    objectFit: "contain",
  },
  details: {
    flex: 1,
  },
  price: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#2c3e50",
  },
  description: {
    marginTop: "10px",
    color: "#555",
  },
  quantityContainer: {
    display: "flex",
    alignItems: "center",
    marginTop: "20px",
    gap: "15px",
  },
  qtyBtn: {
    padding: "8px 15px",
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
  cartBtn: {
    marginTop: "20px",
    padding: "12px 20px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
  },
};

export default ProductDetails;