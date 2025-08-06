import React, { useEffect, useState } from 'react';
import { Card, Container, Row, Col, Button, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/authcontext';
import { useContext } from 'react';
import axios from 'axios';

export default function Account() {
  // Dummy user data
  const { user, loading } = useContext(AuthContext);
  if (loading) return <p>Loading profile...</p>;
  if (!user) return <p>You are not logged in.</p>;

  const [order, setorder] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/order/user`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setorder(res.data.orders);
      } catch (err) {
        console.error('Failed to fetch orders', err);
      }
    };

    fetchOrders();
  }, []);

  return (
    <Container className="mt-5">
      <Row>
        {/* Profile Info */}
        <Col md={4}>
          <Card>
            <Card.Body className="text-center">
              <img
                src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${user.profilePic}`}
                alt="Profile"
                className="rounded-circle mb-3"
                width="100"
                height="100"
              />
              <h5>{user.name}</h5>
              <p>{user.email}</p>

              {/* Styled Edit Profile Link */}
              <Link to="/edit-profile" className="btn btn-outline-primary w-100 mb-2">
                Edit Profile
              </Link>

              {/* Styled Logout Link */}
              <Link to="/logout" className="btn btn-outline-danger w-100">
                Logout
              </Link>
            </Card.Body>
          </Card>
        </Col>

        {/* Order History */}
        <Col md={8}>
          <Card>
            <Card.Header><h5>Order History</h5></Card.Header>
            <ListGroup variant="flush" style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {order.map(order => (
                <ListGroup.Item key={order._id}>
                  <Row className="mb-2">
                    <Col md={4}>
                      <strong>Order #{order._id.slice(-6)}</strong>
                      {order.products.map((item, index) => (
                        <div key={index} className="small text-muted">
                          {item.productname} × {item.quantity}
                        </div>
                      ))}
                    </Col>
                    <Col md={3}>
                      <div><strong>Date</strong></div>
                      <div>{new Date(order.orderdate).toLocaleDateString()}</div>
                    </Col>
                    <Col md={2}>
                      <div><strong>Total</strong></div>
                      <div>₹{order.totalAmount}</div>
                    </Col>
                    <Col md={3}>
                      <div><strong>Status</strong></div>
                      <div className={`text-${order.status === 'delivered' ? 'success' : order.status === 'shipped' ? 'info' : 'warning'}`}>
                        {order.status}
                      </div>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
