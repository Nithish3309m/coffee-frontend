// src/pages/ProductPage.jsx

import { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import Productcard from '../components/productcard';
import axios from 'axios';

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Replace with your real API URL
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/data/products`)
      .then(res => {
        setProducts(res.data); // assumes response is an array of product objects
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load products.');
        setLoading(false);
      });
  }, []);

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Our Coffee Products</h2>

      {loading ? (
        <div className="d-flex justify-content-center my-5">
          <Spinner animation="border" />
        </div>
      ) : error ? (
        <Alert variant="danger" className="text-center">{error}</Alert>
      ) : (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {products.map(product => (
            <Col key={product._id}>
              <Productcard product={product} />
            </Col>
          ))}
        </Row>

      )}
    </Container>
  );
};

export default ProductPage;
