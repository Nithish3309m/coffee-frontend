import React, { useState } from 'react';
import { Table, Button, Badge, Modal } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { useEffect } from 'react';
import axios from 'axios';


export default function AdminCustomers() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [customers, setCustomers] = useState([]);

  const fetchCustomers = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/admin/customers`, {
        headers: {
          Authorization: localStorage.getItem('token'),
        },
      });

      const data = res.data;

      const customersArray =
        Array.isArray(data) ? data :
          Array.isArray(data.customers) ? data.customers :
            [];

      setCustomers(customersArray);
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to fetch customers', 'error');
      setCustomers([]); // Fallback to empty array to prevent crashing
    }
  };


  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleView = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleBlock = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You want block the user",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, block it!'
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.put(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/customers/${id}`, {},
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (res.status === 200) {
          Swal.fire('Blocked!', 'The User has been Blocked.', 'success');
          fetchCustomers();  // reload updated product list
        }
      }
      catch (err) {
        Swal.fire('Error!', err.response?.data?.error || 'Block failed.', 'error');
      }
    }

  };

  const handleUnblock = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'You are about to unblock this user.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Unblock!',
      cancelButtonText: 'Cancel',
    });

    if (confirm.isConfirmed) {
      try {
        const response = await axios.put(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/customers/unblock/${id}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        );
        Swal.fire('Success', 'User unblocked!', 'success');
        fetchCustomers();
      } catch (err) {
        Swal.fire('Error!', err.response?.data?.message || 'Unblock failed.', 'error');
      }
    }
  };


  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'You are about to delete this customer. This action cannot be undone!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete!',
      cancelButtonText: 'Cancel',
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/admin/customers/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        Swal.fire('Deleted!', 'Customer has been deleted.', 'success');
        fetchCustomers();
      } catch (err) {
        Swal.fire('Error!', err.response?.data?.message || 'Delete failed.', 'error');
      }
    }
  };
  const getStatusVariant = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Blocked': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <div>
      <h2>Customer List</h2>
      <Table striped bordered hover responsive className="mt-4">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Registered</th>
            <th>Status</th>
            <th style={{ textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(customers) && customers.length > 0 ? (
            customers.map((user, idx) => (
              <tr key={user._id}>
                <td>{idx + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <Badge bg={getStatusVariant(user.status)}>{user.status}</Badge>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <Button variant="info" size="sm" className="me-2" onClick={() => handleView(user)}>
                    View
                  </Button>

                  {user.status === 'Active' ? (
                    <Button
                      variant="danger"
                      size="sm"
                      className="me-2"
                      onClick={() => handleBlock(user._id)}
                    >
                      Block
                    </Button>
                  ) : (
                    <Button
                      variant="success"
                      size="sm"
                      className="me-2"
                      onClick={() => handleUnblock(user._id)}
                    >
                      Unblock
                    </Button>
                  )}
                  <Button variant="danger" size="sm" onClick={() => handleDelete(user._id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">No customers found.</td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* View Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Customer Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser && (
            <>
              <p><strong>Name:</strong> {selectedUser.name}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Status:</strong> {selectedUser.status}</p>
              <p><strong>Phone no:</strong> {selectedUser.phone}</p>
              <p><strong>Address:</strong> {selectedUser.street}</p>
              <p><strong>state:</strong> {selectedUser.state}</p>
              <p><strong>Registered:</strong> {selectedUser.createdAt}</p>

            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
