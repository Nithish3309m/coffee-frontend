import axios from 'axios';
import React, { useState } from 'react';
import { useEffect } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { AuthContext } from '../context/authcontext';
import { useContext } from 'react';
import { toast } from 'react-toastify';

const EditProfile = () => {
    const { user, setUser, fetchUserProfile } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        profilePic: '',
        street: '',
        city: '',
        state: '',
        pincode: '',
        country: '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'profilePic') {
            setFormData({ ...formData, profilePic: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                profilePic: user.profilePic || '',
                street: user.street || '',
                city: user.city || '',
                state: user.state || '',
                pincode: user.pincode || '',
                country: user.country || '',
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            });
        }
    }, [user]);



    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const formDataToSend = new FormData();
            for (let key in formData) {
                if (formData[key] !== undefined && formData[key] !== null) {
                    formDataToSend.append(key, formData[key]);
                }
            }

            const res = await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/profile/update`,
                formDataToSend,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            if (res.data.success) {
                toast.success("Profile updated successfully");
                await fetchUserProfile(); // ✅ refresh the context user
                setFormData({
                    name: user?.name || '',
                    email: user?.email || '',
                    phone: user?.phone || '',
                    profilePic: user?.profilePic || '',
                    street: user?.street || '',
                    city: user?.city || '',
                    state: user?.state || '',
                    pincode: user?.pincode || '',
                    country: user?.country || '',
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                });

            } else {
                toast.error(res.data.message || "Update failed");
            }
        } catch (err) {
            console.error("Update error:", err);
            toast.error("Server error");
        }
    };






    return (
        <Container className="py-5">
            <Card className="p-4 shadow-lg" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h3 className="mb-4 text-center">Edit Profile</h3>
                <Form onSubmit={handleSubmit}>

                    {/* Profile Picture */}
                    <Form.Group className="mb-3">
                        <Form.Label>Profile Picture</Form.Label>
                        <Form.Control
                            type="file"
                            name="profilePic"
                            accept="image/*"
                            onChange={handleChange}
                        />
                    </Form.Group>

                    {/* Name */}
                    <Form.Group className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                        />
                    </Form.Group>

                    {/* Email */}
                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                        />
                    </Form.Group>

                    {/* Phone */}
                    <Form.Group className="mb-3">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="9876543210"
                        />
                    </Form.Group>

                    <hr />
                    <h5 className="mt-4">Address</h5>

                    {/* Street */}
                    <Form.Group className="mb-3">
                        <Form.Label>Street</Form.Label>
                        <Form.Control
                            type="text"
                            name="street"
                            value={formData.street}
                            onChange={handleChange}
                            placeholder="123 Main St"
                        />
                    </Form.Group>

                    {/* City */}
                    <Form.Group className="mb-3">
                        <Form.Label>City</Form.Label>
                        <Form.Control
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="Your City"
                        />
                    </Form.Group>

                    {/* State */}
                    <Form.Group className="mb-3">
                        <Form.Label>State</Form.Label>
                        <Form.Control
                            type="text"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            placeholder="Your State"
                        />
                    </Form.Group>

                    {/* Pincode */}
                    <Form.Group className="mb-3">
                        <Form.Label>Pincode</Form.Label>
                        <Form.Control
                            type="text"
                            name="pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                            placeholder="123456"
                        />
                    </Form.Group>

                    {/* Country */}
                    <Form.Group className="mb-3">
                        <Form.Label>Country</Form.Label>
                        <Form.Control
                            type="text"
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            placeholder="India"
                        />
                    </Form.Group>

                    <hr />
                    <h5 className="mt-4">Change Password</h5>

                    {/* Current Password */}
                    <Form.Group className="mb-3">
                        <Form.Label>Current Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="currentPassword"
                            value={formData.currentPassword}
                            onChange={handleChange}
                            placeholder="Current Password"
                        />
                    </Form.Group>

                    {/* New Password */}
                    <Form.Group className="mb-3">
                        <Form.Label>New Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            placeholder="New Password"
                        />
                    </Form.Group>

                    {/* Confirm Password */}
                    <Form.Group className="mb-3">
                        <Form.Label>Confirm New Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm New Password"
                        />
                    </Form.Group>

                    <Button type="submit" variant="primary" className="w-100">Save Changes</Button>
                </Form>
            </Card>
        </Container>
    );
};

export default EditProfile;
