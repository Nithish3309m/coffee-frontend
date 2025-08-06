import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useCart } from '../context/cartcontext';
import { AuthContext } from '../context/authcontext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const Checkout = () => {
    const [cartItems, setCartItems] = useState([]);
    const [address, setAddress] = useState({
        fullName: '',
        street: '',
        city: '',
        postalCode: '',
        country: '',
    });
    const [paymentMethod] = useState('cod'); // Fixed to 'cod' only
    const { fetchCartCount } = useCart();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);


    // Auto-fill address from user profile (if available)
    useEffect(() => {
        if (user) {
            setAddress((prev) => ({
                ...prev,
                fullName: user.name || '',
                street: user.street || '',
                city: user.city || '',
                postalCode: user.pincode || '',
                country: user.country || '',
            }));
        }
    }, [user]);

    // Fetch cart items
    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_BACKEND_URL}/api/cart/products`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            })
            .then((res) => setCartItems(res.data))
            .catch((err) => console.error(err));
    }, []);

    const handlePlaceOrder = async () => {
        const { fullName, street, city, postalCode, country } = address;

        if (!fullName || !street || !city || !postalCode || !country) {
            return Swal.fire('error', 'Please fill out all shipping fields', 'error');
        }

        try {
            setLoading(true);
           await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/order/create`, {
                address: address, // from user input
                paymentMethod: 'Cash on Delivery', // or a selected option
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });

            toast.success('Order placed successfully!');
            fetchCartCount();
            navigate('/account');

        } catch (err) {
            console.error(err);
            toast.error('Failed to place order');
        }
        finally {
            setLoading(false); // Hide loading
        }
    };

    const getTotal = () =>
        cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Checkout</h2>

            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className="row">
                    {/* Shipping Info */}
                    <div className="col-md-6">
                        <div className="card p-4 mb-4">
                            <h5>Shipping Address</h5>

                            <div className="mb-3">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={address.fullName}
                                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label>Street Address</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={address.street}
                                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label>City</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={address.city}
                                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label>Postal Code</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={address.postalCode}
                                    onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label>Country</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={address.country}
                                    onChange={(e) => setAddress({ ...address, country: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label>Payment Method</label>
                                <input
                                    className="form-control"
                                    value="Cash on Delivery"
                                    disabled
                                />
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="col-md-6">
                        <div className="card p-4">
                            <h5>Order Summary</h5>
                            <ul className="list-group mb-3">
                                {cartItems.map((item) => (
                                    <li key={item._id} className="list-group-item d-flex justify-content-between">
                                        <div>
                                            {item.name} <small>x {item.qty}</small>
                                        </div>
                                        <div>₹{item.price * item.qty}</div>
                                    </li>
                                ))}
                                <li className="list-group-item d-flex justify-content-between">
                                    <strong>Total</strong>
                                    <strong>₹{getTotal()}</strong>
                                </li>
                            </ul>



                            <button className="btn btn-success w-100" onClick={handlePlaceOrder} disabled={loading}>
                                {loading ? 'Placing Order...' : 'Place Order'}
                            </button>

                            {loading && (
                                <div className="loading-overlay">
                                    <div className="spinner"></div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Checkout;
