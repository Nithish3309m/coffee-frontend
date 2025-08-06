import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import ProductCard from "../components/productcard";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products`);
      setProduct(res.data.products || []);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="display-4 fw-bold">☕ Discover Your Perfect Brew</h1>
          <p className="lead mt-3">Artisan coffee, straight to your doorstep</p>
          <button className="btn btn-light mt-4 px-4 py-2 fw-bold hero-btn">Shop Now</button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products-section">
        <Container>
          <h2 className="section-title text-center mb-4">🔥 Featured Products</h2>
          <Row className="g-4 justify-content-center">
            {product.map((prod, idx) => (
              <Col key={idx} xs={12} sm={6} md={4} lg={3}>
                <ProductCard product={prod} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Shop By Category */}
      <section className="category-section">
        <Container>
          <h2 className="section-title text-center mb-5">☕ Shop by Category</h2>
          <Row className="text-center g-4">
            <Col md={4}>
              <div className="category-box">
                <div className="category-icon">☕</div>
                <h5 className="mt-3">Espresso Beans</h5>
                <p className="text-muted">Strong and bold beans for a perfect shot.</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="category-box">
                <div className="category-icon">🫘</div>
                <h5 className="mt-3">Ground Coffee</h5>
                <p className="text-muted">Pre-ground for convenience and flavor.</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="category-box">
                <div className="category-icon">🎯</div>
                <h5 className="mt-3">Coffee Capsules</h5>
                <p className="text-muted">Quick brew pods for busy mornings.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Promotional Banner */}
      <section className="promo-banner text-white text-center py-5">
        <Container>
          <h2>💥 Summer Sale is On!</h2>
          <p>Get up to 30% off on selected blends. Limited time only.</p>
          <button className="btn btn-light px-4 py-2 mt-2">Explore Deals</button>
        </Container>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section text-center py-5">
        <Container>
          <h3>Subscribe to Our Newsletter</h3>
          <p>Be the first to get our latest offers and coffee news</p>
          <form className="d-flex flex-column flex-md-row justify-content-center align-items-center mt-3">
            <input
              type="email"
              className="form-control mb-3 mb-md-0 me-md-2 newsletter-input"
              placeholder="Enter your email"
            />
            <button type="submit" className="btn btn-warning px-4 rounded-pill newsletter-btn">
              Subscribe
            </button>
          </form>
        </Container>
      </section>
    </div>
  );
}
