import './App.css';
import FooterComponent from './components/FooterComponent';
import HeaderComponent from './components/HeaderComponent';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import EmployeeComponent from './components/EmployeeComponent';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HelloWorld from './HelloWorld'; 

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />

        <div className="container mt-3">
          <Routes>
            
            <Route path='/' element={<ListEmployeeComponent />} />

            
            <Route path='/employees' element={<ListEmployeeComponent />} />

            
            <Route path='/add-employee' element={<EmployeeComponent />} />

            
            <Route path='/edit-employee/:id' element={<EmployeeComponent />} />

            
            <Route path='/hello' element={<HelloWorld />} />
          </Routes>
        </div>

        <FooterComponent />
      </BrowserRouter>
    </>
  );
}

export default App;
