import { useState } from 'react';
import { Form, Button, Card, Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthContext } from '../context/authcontext';
import { useContext } from 'react';
import Swal from 'sweetalert2';
import { useCart } from '../context/cartcontext';



export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const { fetchCartCount } = useCart();


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/login`, {
                email,
                password
            });

            if (res.data.success) {
                login(res.data.token);
                toast.success(res.data.message);
                await fetchCartCount();
                setTimeout(() => {
                    navigate('/');
                }, 2000);

            } else {
                toast.error(res.data.message);
            }

        } catch (error) {
            if (error.response && error.response.status === 403) {
                Swal.fire('Blocked', 'Your account has been blocked by the admin.', 'error');
            } else {
                toast.error(error.response?.data?.message || "Login failed");
            }
        }

        console.log('Login submitted:', { email, password });
    };


    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={6} lg={5}>
                    <Card className="shadow p-4">
                        <h3 className="mb-4 text-center">Login</h3>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3" controlId="formEmail">
                                <Form.Label>Email address</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formPassword">
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </Form.Group>

                            <Button variant="primary" type="submit" className="w-100">
                                Login
                            </Button>
                            <div className="text-center mt-3">
                                <small>
                                    Don't have an account? <Link to="/register">Register</Link>
                                </small>
                            </div>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
