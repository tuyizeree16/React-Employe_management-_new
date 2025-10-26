import React, { useEffect, useState } from 'react'

import { listEmployee, deleteEmployee } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom'

const ListEmployeeComponent = () => {
    
    const [employees, setEmployees] = useState([])
    const navigate = useNavigate();
    
    
    function getAllEmployees() {
        listEmployee()
            .then((response) => {
                setEmployees(response.data); 
            })
            .catch(error => {
                console.error("Error fetching employee list:", error);
            });
    }

    useEffect(() => {
        getAllEmployees();
    }, [])
    
    
    function addNewEmployee(){
        navigate('/add-employee')
    }

        function updateEmployee(id){
        navigate(`/edit-employee/${id}`) 
    }

    function removeEmployee(id) {
       
        if (!window.confirm("Are you sure you want to delete this employee?")) {
            return;
        }

        deleteEmployee(id)
            .then(() => {
                
                setEmployees(employees.filter(employee => employee.id !== id));
            })
            .catch(error => {
                console.error("Error deleting employee:", error);
            });
    }

    return (
        <div className='container'>
            <h2 className='text-center'>List Of Employees</h2>
            
            {/* ✅ ADD Button: Correctly wired to navigate to the Add form */}
            <button 
                className='btn btn-primary mb-2' 
                onClick={addNewEmployee}
            >
                New Employee
            </button> 

            <table className='table table-striped table-bordered'> 
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        employees.map(employee => ( 
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstname}</td> 
                                <td>{employee.lastname}</td>
                                <td>{employee.email}</td>
                                <td>
                                    {/* UPDATE Button: Correctly wired to updateEmployee(id) */}
                                    <button 
                                        className='btn btn-info' 
                                        onClick={() => updateEmployee(employee.id)}
                                        style={{ marginRight: '10px' }}
                                    >
                                        Update
                                    </button>
                                    
                                    {/* ✅ DELETE Button: Correctly wired to removeEmployee(id) */}
                                    <button 
                                        className='btn btn-danger' 
                                        onClick={() => removeEmployee(employee.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default ListEmployeeComponent;