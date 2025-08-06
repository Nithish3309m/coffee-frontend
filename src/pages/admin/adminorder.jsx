import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Table, Button, Badge, Modal } from 'react-bootstrap';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/order/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setOrders(res.data.orders);
    } catch (err) {
      console.error('Failed to fetch admin orders:', err);
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Shipped': return 'info';
      case 'Delivered': return 'success';
      default: return 'secondary';
    }
  };

  const handleView = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/order/updatestatus/${id}`, {
        status: newStatus,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchOrders();
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Order List</h2>
      <Table striped bordered hover responsive className="mt-4">
        <thead>
          <tr>
            <th>#</th>
            <th>Customer</th>
            <th>Total (₹)</th>
            <th>Date</th>
            <th>Status</th>
            <th style={{ textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, idx) => (
            <tr key={order._id}>
              <td>{idx + 1}</td>
              <td>{order.userId?.name || 'Unknown'}</td>
              <td>₹{order.totalAmount}</td>
              <td>{new Date(order.orderdate).toLocaleDateString()}</td>
              <td>
                <Badge bg={getStatusVariant(order.status)}>{order.status}</Badge>
              </td>
              <td style={{ textAlign: 'center' }}>
                <Button
                  variant="primary"
                  size="sm"
                  className="me-2"
                  onClick={() => handleView(order)}
                >
                  View
                </Button>
                {order.status === 'Pending' && (
                  <Button
                    variant="info"
                    size="sm"
                    className="me-2"
                    onClick={() => updateStatus(order._id, 'Shipped')}
                  >
                    Mark Shipped
                  </Button>
                )}
                {order.status !== 'Delivered' && (
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => updateStatus(order._id, 'Delivered')}
                  >
                    Mark Delivered
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Order Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder ? (
            <div>
              <p><strong>Customer:</strong> {selectedOrder.userId?.name}</p>
              <p><strong>Total:</strong> ₹{selectedOrder.totalAmount}</p>
              <p><strong>Status:</strong> {selectedOrder.status}</p>
              <p><strong>Date:</strong> {new Date(selectedOrder.orderdate).toLocaleString()}</p>
              <hr />
              <h5>Products:</h5>
              {selectedOrder.products.map((prod, idx) => (
                <div key={idx}>
                  <p>
                    {prod.productname} - {prod.quantity} × ₹{prod.price} = ₹{prod.quantity * prod.price}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p>No order selected.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
