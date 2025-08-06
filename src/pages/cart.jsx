import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Image, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useCart } from '../context/cartcontext';


export default function Cart() {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const { fetchCartCount } = useCart();


    const fetchCart = () => {
        axios
            .get(`${import.meta.env.VITE_BACKEND_URL}/api/cart/products`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            })
            .then((res) => {
                setCartItems(res.data);
            })
            .catch((err) => console.error(err));
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQty = async (id, newQty) => {
        const item = cartItems.find(i => i._id === id);
        if (!item) return;

        if (newQty < 1) return;
        if (newQty > item.stock) {
            toast.info(`Only ${item.stock} available`);
            return;
        }

        try {
            // Update frontend state
            setCartItems((prev) =>
                prev.map((item) => (item._id === id ? { ...item, qty: newQty } : item))
            );

            // Send update to backend
            await axios.put(
                `${import.meta.env.VITE_BACKEND_URL}/api/cart/update/${id}`,
                { quantity: newQty },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                }
            );

            await fetchCartCount();
        } catch (err) {
            console.error('Failed to update quantity:', err);
            toast.error('Failed to update cart');
        }
    };

    const removeFromCart = (id) => {
        axios
            .delete(`${import.meta.env.VITE_BACKEND_URL}/api/cart/remove/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            })
            .then(() => {
                setCartItems((prev) => prev.filter((item) => item._id !== id));
                fetchCartCount();
            })
            .catch((err) => console.error(err));
    };

    const totalPrice = cartItems.reduce(
        (acc, item) => acc + item.price * item.qty,
        0
    );

    return (
        <Container className="py-5">
            <Row>
                {/* Left: Cart Items */}
                <Col md={8}>
                    <h4 className="mb-4">Your Cart</h4>
                    {cartItems.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        cartItems.map((item) => (
                            <Card key={item._id} className="mb-3 p-3 shadow-sm">
                                <Row className="align-items-center">
                                    <Col xs={3}>
                                        <Image
                                            src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${item.image}`}
                                            alt={item.name}
                                            fluid
                                            rounded
                                        />
                                    </Col>
                                    <Col xs={3}>
                                        <h6 className="fw-bold">{item.name}</h6>
                                        <p className="text-muted mb-1">₹{item.price}</p>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => removeFromCart(item._id)}
                                        >
                                            Remove
                                        </Button>
                                    </Col>
                                    <Col xs={3}>
                                        <div className="d-flex align-items-center">
                                            <Button
                                                variant="outline-secondary"
                                                size="sm"
                                                onClick={() => updateQty(item._id, item.qty - 1)}
                                            >
                                                -
                                            </Button>
                                            <span className="mx-2">{item.qty}</span>
                                            <Button
                                                variant="outline-secondary"
                                                size="sm"
                                                onClick={() => updateQty(item._id, item.qty + 1)}
                                            >
                                                +
                                            </Button>
                                        </div>
                                    </Col>
                                    <Col xs={3}>
                                        <h6 className="text-end">₹{item.qty * item.price}</h6>
                                    </Col>
                                </Row>
                            </Card>
                        ))
                    )}
                </Col>

                {/* Right: Summary */}
                <Col md={4}>
                    <Card className="p-4 shadow-sm">
                        <h5>Summary</h5>
                        <hr />
                        <div className="d-flex justify-content-between mb-2">
                            <span>Total:</span>
                            <span className="fw-bold">₹{totalPrice}</span>
                        </div>
                        <Button
                            variant="dark"
                            className="w-100 mt-3 rounded-pill"
                            onClick={() => navigate('/checkout')}
                            disabled={cartItems.length === 0}
                        >
                            Proceed to Checkout
                        </Button>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
