import React, { useState, useEffect } from 'react';
import { createEmployee, getEmployeeById, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {
   
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [email, setEmail] = useState('');
    
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();
   
    const { id } = useParams(); 

  
    function validateForm() {
        let valid = true;
        const errorsCopy = {};

        if (firstname.trim()) {
            errorsCopy.firstname = '';
        } else {
            errorsCopy.firstname = 'First name is required';
            valid = false;
        }

        if (lastname.trim()) {
            errorsCopy.lastname = '';
        } else {
            errorsCopy.lastname = 'Last name is required';
            valid = false;
        }
        
       
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.trim() && emailRegex.test(email)) {
            errorsCopy.email = '';
        } else {
            errorsCopy.email = 'Valid email is required';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    
    function saveOrUpdateEmployee(e) {
        e.preventDefault(); 

        if (validateForm()) {
            const employee = { firstname, lastname, email };
            console.log(employee);

            if (id) {
             
                updateEmployee(id, employee).then(() => {
                    navigate('/employees');
                }).catch(error => {
                    console.error("Error updating employee:", error);
                });
            } else {
                createEmployee(employee).then(() => {
                    navigate('/employees');
                }).catch(error => {
                    console.error("Error creating employee:", error);
                });
            }
        }
    }

    useEffect(() => {
        
        if (id) {
            getEmployeeById(id).then((response) => {
                setFirstname(response.data.firstname);
                setLastname(response.data.lastname);
                setEmail(response.data.email);
            }).catch(error => {
                console.error("Error fetching employee for update:", error);
            });
        }
    }, [id]); 

    
    function pageTitle() {
        return id ? 'Update Employee' : 'Add Employee';
    }

    return (
        <div className='container'>
            <br /> <br />
            <div className='row'>
                <div className='card col-md-6 offset-md-3 offset-md-3'>
                    <h2 className='text-center'>{pageTitle()}</h2>
                    <div className='card-body'>
                        <form>
                            {/* First Name Field */}
                            <div className='form-group mb-2'>
                                <label className='form-label'>First Name:</label>
                                <input
                                    type='text'
                                    placeholder='Enter Employee First Name'
                                    name='firstname'
                                    value={firstname}
                                    className={`form-control ${errors.firstname ? 'is-invalid' : ''}`}
                                    onChange={(e) => setFirstname(e.target.value)}
                                />
                                {errors.firstname && <div className='invalid-feedback'>{errors.firstname}</div>}
                            </div>
                            
                            {/* Last Name Field */}
                            <div className='form-group mb-2'>
                                <label className='form-label'>Last Name:</label>
                                <input
                                    type='text'
                                    placeholder='Enter Employee Last Name'
                                    name='lastname'
                                    value={lastname}
                                    className={`form-control ${errors.lastname ? 'is-invalid' : ''}`}
                                    onChange={(e) => setLastname(e.target.value)}
                                />
                                {errors.lastname && <div className='invalid-feedback'>{errors.lastname}</div>}
                            </div>
                            
                            {/* Email Field */}
                            <div className='form-group mb-2'>
                                <label className='form-label'>Email:</label>
                                <input
                                    type='email'
                                    placeholder='Enter Employee Email'
                                    name='email'
                                    value={email}
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                            </div>
                            
                            {/* Save/Update and Cancel Buttons */}
                            <button className='btn btn-success' onClick={saveOrUpdateEmployee}>
                                {id ? 'Update' : 'Save'}
                            </button>
                            <button 
                                className='btn btn-danger' 
                                onClick={() => navigate('/employees')} 
                                style={{ marginLeft: '10px' }}
                            >
                                Cancel
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeComponent;