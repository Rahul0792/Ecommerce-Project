import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Form } from "react-bootstrap";
import "./UpdateUser.css";

const UpdateUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
  });

  // Fetch employee details by ID
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/employee/${id}`);
        if (!response.ok) throw new Error("Failed to fetch employee");
        const data = await response.json();
        setFormData(data);
      } catch (error) {
        console.error("Error fetching employee:", error.message);
      }
    };
    fetchEmployee();
  }, [id]);

  // Handle input change
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle update submit (PUT or PATCH depending on backend)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:8080/api/employee/${id}`, {
        method: "PUT", // or "PATCH" if your backend supports partial update
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      alert("Employee updated successfully!");
      navigate("/"); // redirect back to dashboard
    } catch (error) {
      console.error("Error updating employee:", error.message);
    }
  };

  return (
    <>
      <div className="center-form">
        <h1>Edit Employee</h1>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formBasicName">
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              placeholder="Enter name"
              onChange={handleInputChange}
              autoComplete="name"
            />
          </Form.Group>

          <Form.Group controlId="formBasicEmail">
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              placeholder="Enter email"
              onChange={handleInputChange}
              autoComplete="email"
            />
          </Form.Group>

          <Form.Group controlId="formBasicPhone">
            <Form.Control
              type="text"
              name="phone"
              value={formData.phone}
              placeholder="Enter phone no:"
              onChange={handleInputChange}npm run dev
              
              autoComplete="tel"
            />
          </Form.Group>

          <Form.Group controlId="formBasicDepartment">
            <Form.Control
              type="text"
              name="department"
              value={formData.department}
              placeholder="Enter department"
              onChange={handleInputChange}
              autoComplete="organization"
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100 mt-3">
            Update Employee
          </Button>
        </Form>
      </div>
    </>
  );
};

export default UpdateUser;
