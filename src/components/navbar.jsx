import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Dropdown from 'react-bootstrap/Dropdown';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle, FaShoppingCart } from 'react-icons/fa';
import { AuthContext } from '../context/authcontext';
import { useContext } from 'react';
import { useCart } from '../context/cartcontext';

export default function Navbarcomponent() {
  const expand = 'md';
  const { isLoggedIn, logout, loading } = useContext(AuthContext);
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Navbar expand={expand} className="shadow-sm bg-light">
      <Container fluid>
        <Navbar.Brand as={Link} to="/">Coffee</Navbar.Brand>

        <div className="d-md-none position-relative me-3">
          <Link to="/cart" className="text-dark position-relative">
            <FaShoppingCart size={22} />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.6rem' }}>
              {cartCount}
            </span>
          </Link>
        </div>

        <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
        <Navbar.Offcanvas id={`offcanvasNavbar-expand-${expand}`} placement="end">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Menu</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="align-items-center ms-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/products">Products</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact</Nav.Link>

              {/* Cart */}
              <div className="d-none d-md-block position-relative mx-3">
                <Link to="/cart" className="text-dark position-relative">
                  <FaShoppingCart size={22} />
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.6rem' }}>
                    {cartCount}
                  </span>
                </Link>
              </div>

              {/* Auth Dropdown */}
              {!loading && (
                <Dropdown align="end">
                  <Dropdown.Toggle
                    as="div"
                    className="d-flex align-items-center bg-transparent border-0 ms-2"
                    style={{ cursor: 'pointer' }}
                  >
                    <FaUserCircle size={24} className="text-dark" />
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    {isLoggedIn ? (
                      <>
                        <Dropdown.Item as={Link} to="/account">My Account</Dropdown.Item>
                        <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                      </>
                    ) : (
                      <Dropdown.Item as={Link} to="/login">Login</Dropdown.Item>
                    )}
                  </Dropdown.Menu>
                </Dropdown>
              )}
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}
