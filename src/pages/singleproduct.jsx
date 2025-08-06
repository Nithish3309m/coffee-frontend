import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button, Container, Row, Col, Image } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useCart } from '../context/cartcontext';




export default function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  const { fetchCartCount } = useCart();


  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/data/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const increaseQty = () => {
    if (qty < product.stock) {
      setQty(qty + 1);
    } else {
      toast.info(`Only ${product.stock} in stock`);
    }
  };

  const decreaseQty = () => {
    if (qty > 1) setQty(qty - 1);
  };



  const handleAddToCart = async () => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');

    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/cart/add`,
        {
          productId: product._id,
          quantity: qty,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      await fetchCartCount(); 
      toast.success('Product added to cart');
    } catch (err) {
      console.error(err);
      toast.error('Failed to add to cart');
    }
  };

  if (!product) return <div className="text-center py-5">Loading...</div>;

  return (
    <Container className="py-5">
      <Row className="g-5 align-items-start">
        {/* Left: Product Image */}
        <Col md={6}>
          <div className="border rounded shadow-sm overflow-hidden">
            <Image
              src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${product.image}`}
              alt={product.name}
              fluid
              style={{ objectFit: 'cover', width: '100%', maxHeight: '500px' }}
            />
          </div>
        </Col>

        {/* Right: Product Details */}
        <Col md={6}>
          <h2 className="fw-bold mb-3">{product.name}</h2>
          <p className="text-muted">{product.description}</p>
          <h4 className="text-success fw-semibold mb-2">₹{product.price}</h4>
          <p className="text-secondary">Stock: {product.stock}</p>

          {/* Quantity Controls */}
          <div className="d-flex align-items-center mb-4">
            <Button variant="outline-dark" onClick={decreaseQty}>-</Button>
            <span className="px-3 fs-5">{qty}</span>
            <Button variant="outline-dark" onClick={increaseQty}>+</Button>
          </div>

          <Button
            variant="dark"
            className="rounded-pill px-4"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </Col>
      </Row>
    </Container>
  );
}
