import React, { useState } from 'react';
import "./PostUser.css";
import { Button, Form } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';

const PostUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: ""
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);

    try {
      const response = await fetch("http://localhost:8080/api/employee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      console.log("Employee created:", data);
      navigate("/")

    } catch (error) {
      console.error("Error creating employee:", error.message);
    }
  };

  return (
    <>
      <div className='center-form'></div>
      <h1>Post New Employee</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId='formBasicName'>
          <Form.Control
            type="text"
            name="name"
            value={formData.name}
            placeholder='Enter name'
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group controlId='formBasicEmail'>
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            placeholder='Enter email'
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group controlId='formBasicPhone'>
          <Form.Control
            type="text"
            name="phone"
            value={formData.phone}
            placeholder='Enter phone no:'
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group controlId='formBasicDepartment'>
          <Form.Control
            type="text"
            name="department"
            value={formData.department}
            placeholder='Enter department'
            onChange={handleInputChange}
          />
        </Form.Group>

        <Button variant="primary" type="submit" className='w-100'>
          Post Employee
        </Button>
      </Form>
    </>
  );
};

export default PostUser;
