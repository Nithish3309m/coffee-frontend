import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';


export default function Productcard({ product }) {
  if (!product) return null;

  return (
    <Card className="product-card border-0 rounded-4 overflow-hidden shadow-sm">
      <div className="product-img-wrapper">
        <Card.Img
          variant="top"
          src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${product.image}`}
          className="product-img"
        />
      </div>
      <Card.Body className="d-flex flex-column p-3">
        <Card.Title className="fs-6 fw-bold text-dark mb-1">{product.name}</Card.Title>
        <Card.Text className="text-muted small mb-2 product-desc">
          {product.description}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="price-tag fw-semibold text-primary">₹{product.price}</span>
          <Link to={`/product/${product._id}`}>
            <Button variant="outline-dark" size="sm" className="rounded-pill">
              View Details
            </Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}
