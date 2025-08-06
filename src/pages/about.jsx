import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <div style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1509042239860-f550ce710b93)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '100px 0',
        color: 'white',
        textAlign: 'center'
      }}>
        <h1 className="fw-bold">About BrewBlend</h1>
        <p>Your trusted coffee companion — crafted with care, delivered with love.</p>
      </div>

      {/* Main Content */}
      <Container className="my-5">
        <Row className="mb-4">
          <Col md={6}>
            <h3>Who We Are</h3>
            <p>
              At BrewBlend, we're passionate about delivering the best coffee experience.
              From carefully sourced beans to expertly crafted brews, our goal is to bring café-quality coffee to your home.
            </p>
          </Col>
          <Col md={6}>
            <img
              src="https://images.unsplash.com/photo-1541167760496-1628856ab772"
              alt="coffee beans"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>

        <Row className="mb-4">
          <Col md={4}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>🌱 Sustainable Sourcing</Card.Title>
                <Card.Text>
                  We partner with ethical farms to source the highest quality beans with sustainability in mind.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>🔥 Roasted to Perfection</Card.Title>
                <Card.Text>
                  Our beans are freshly roasted in small batches to ensure flavor, freshness, and richness.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>🚀 Fast Delivery</Card.Title>
                <Card.Text>
                  We ship your favorite brews quickly and safely to keep the freshness intact.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Contact Section */}
        <Row className="mt-5">
          <Col md={6}>
            <h4>📞 Get in Touch</h4>
            <p><strong>Email:</strong> support@brewblend.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Location:</strong> 123 Coffee Lane, Bengaluru, India</p>
            <Button variant="dark">Contact Us</Button>
          </Col>
          <Col md={6}>
            <img
              src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca"
              alt="Contact us"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>
    </>
  );
}
