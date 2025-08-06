import axios from 'axios';
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { toast } from 'react-toastify';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [loading, setLoading] = useState(false); // NEW

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // START LOADING

    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/contact`, formData);

      if (res.data.success) {
        toast.success("Message has been sent");
      } else {
        toast.error("Message not sent");
      }
    } catch (error) {
      toast.error("Message not been sent");
      console.error(error);
    }

    setFormData({ name: '', email: '', message: '' });
    setLoading(false); // END LOADING
  };

  return (
    <>
      {/* Header Banner */}
      <div style={{
        background: 'url(https://images.unsplash.com/photo-1506765515384-028b60a970df)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '100px 0',
        color: 'white',
        textAlign: 'center'
      }}>
        <h1 className="fw-bold">Contact Us</h1>
        <p>We’d love to hear from you!</p>
      </div>

      {/* Contact Form */}
      <Container className="my-5">
        <Row>
          <Col md={6}>
            <h4>Send Us a Message</h4>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Your name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </Form.Group>

              <Button variant="dark" type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </Form>
          </Col>

          {/* Contact Details */}
          <Col md={6}>
            <Card className="p-4 shadow-sm">
              <h4>Contact Info</h4>
              <p><strong>📍 Address:</strong> 123 Coffee Lane, Bengaluru, India</p>
              <p><strong>📞 Phone:</strong> +91 98765 43210</p>
              <p><strong>✉️ Email:</strong> support@brewblend.com</p>
              <p><strong>⏰ Working Hours:</strong> Mon–Sat, 9am–6pm</p>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}
