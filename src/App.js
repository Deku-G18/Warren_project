import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Getproducts from './components/Getproducts';
import Addproducts from './components/Addproducts';
import Signup from './components/Signup'
import Signin from './components/Signin';
import Notfound from './components/Notfound';

import Navbar from "./components/Navbar";

import 'bootstrap/dist/css/bootstrap.min.css'
import Signin1 from './components/Signin1';
import Makepayment from './components/Makepayment';
// import Form from './components/Form';
function App() {
  return (
    
    <Router>
      <div className="App">
      <header className="App-header">
      <h1>Welcome to CryptoK9 sales</h1>
      </header>
    <Navbar />
    </div>
    <Routes>
      <Route path='/' element={<Getproducts />} />
      <Route path='/addproduct' element={<Addproducts />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/signin' element={<Signin />} />
      <Route path='/signin1' element={<Signin1 />} />      
      <Route path='*' element={<Notfound />} />
      <Route path='/makepayment' element={<Makepayment />} />
      {/* <Route path='/form' element={<Form />} /> */}
    </Routes>
    </Router>
  );
}

export default App;
