import React, { useEffect, useState } from 'react';
import { Button, Table, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';



export default function AdminProducts() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    image: null,
  });
  const [products, setProducts] = useState([]);

  const [isEdit, setIsEdit] = useState(false);




  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This product will be permanently deleted!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.delete(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/products/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (res.status === 200) {
          Swal.fire('Deleted!', 'The product has been deleted.', 'success');
          fetchProducts(); // reload updated product list
        }
      } catch (err) {
        Swal.fire('Error!', err.response?.data?.error || 'Delete failed.', 'error');
      }
    }
  };
  const handleAddProductClick = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEdit(false);
    setNewProduct({
      name: '',
      description: '',
      price: '',
      stock: '',
      image: null,
    });
  };


  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setNewProduct({ ...newProduct, image: files[0] });
    } else {
      setNewProduct({ ...newProduct, [name]: value });
    }
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Unauthorized!');
        navigate('/admin');
        return;
      }

      const decoded = jwtDecode(token);
      if (decoded.role !== 'admin') {
        toast.error('Access Denied!');
        navigate('/admin');
        return;
      }

      const data = new FormData();
      for (let key in newProduct) {
        if (key === 'image' && !newProduct[key]) continue; // skip image if not provided
        data.append(key, newProduct[key]);
      }

      const url = isEdit
        ? `${import.meta.env.VITE_BACKEND_URL}/api/admin/products/${newProduct._id}`
        : `${import.meta.env.VITE_BACKEND_URL}/api/admin/products`;

      const method = isEdit ? 'put' : 'post';

      const res = await axios({
        method,
        url,
        data,
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 200 || res.status === 201) {
        toast.success(isEdit ? 'Product updated!' : 'Product added!');
        handleCloseModal();
        fetchProducts();
      }

    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to submit product');
      console.error('Product Submit Error:', error);
    }
  };



  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/admin/products`);
      setProducts(res.data); // assuming response is array of products
    } catch (error) {
      toast.error('Failed to fetch products');
      console.error('Fetch Error:', error);
    }
  };

  // ✅ FIXED: useEffect for initial data fetch
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (product) => {
    setIsEdit(true);
    setNewProduct({
      _id: product._id, // needed for update
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image: null, // Keep it null unless user wants to upload new image
    });
    setShowModal(true);
  };



  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Product List</h2>
        <Button variant="success" onClick={handleAddProductClick}>
          + Add Product
        </Button>
      </div>

      <Table striped bordered hover responsive className="mt-4">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Price (₹)</th>

            <th>Stock</th>
            <th style={{ textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod, index) => (
            <tr key={prod._id}>
              <td>{index + 1}</td>
              <td>{prod.name}</td>
              <td>{prod.price}</td>

              <td>{prod.stock}</td>
              <td style={{ textAlign: 'center' }}>
                <Button variant="warning" size="sm" className="me-2" onClick={() => handleEdit(prod)}
                >
                  Edit
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleDelete(prod._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Add Product Modal */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{isEdit ? 'Edit Product' : 'Add New Product'}</Modal.Title>

        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="productName" className="mb-3">
              <Form.Label>Product Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={newProduct.name}
                onChange={handleInputChange}
                placeholder="Enter product name"
                required
              />
            </Form.Group>

            <Form.Group controlId="productDescription" className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={newProduct.description}
                onChange={handleInputChange}
                placeholder="Enter product description"
              />
            </Form.Group>

            <Form.Group controlId="productPrice" className="mb-3">
              <Form.Label>Price (₹)</Form.Label>
              <Form.Control
                type="number"
                name="price"
                value={newProduct.price}
                onChange={handleInputChange}
                placeholder="Enter product price"
              />
            </Form.Group>

            <Form.Group controlId="productStock" className="mb-3">
              <Form.Label>Stock</Form.Label>
              <Form.Control
                type="number"
                name="stock"
                value={newProduct.stock}
                onChange={handleInputChange}
                placeholder="Enter stock quantity"
              />
            </Form.Group>

            <Form.Group controlId="productImage" className="mb-3">
              <Form.Label>Image</Form.Label>
              <Form.Control
                type="file"
                name="image"
                accept="image/*"
                onChange={handleInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmitProduct}>
            {isEdit ? 'Update Product' : 'Save Product'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
