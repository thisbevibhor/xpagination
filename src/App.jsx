import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json'
const ROWS_PER_PAGE = 10

function App() {
  const [employees, setEmployees] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setEmployees(data)
    } catch (error) {
      alert('failed to fetch data')
    }
  }

  const totalPages = Math.ceil(employees.length / ROWS_PER_PAGE)

  const startIndex = (currentPage - 1) * ROWS_PER_PAGE
  const currentEmployees = employees.slice(startIndex, startIndex + ROWS_PER_PAGE)

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <div className="app">
      <h1>Employee Data Table</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {currentEmployees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={handlePrevious}>Previous</button>
        <span className="page-number">{currentPage}</span>
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  )
}

export default App
