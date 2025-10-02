
import React from 'react';
import Home from './Home';
import About from './About';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Productes from './Productes';
import Product from './Product';
import Error from './Error';

const Ap = () => {
    return (
        <Router>
            <Link to='/ '>Home</Link>{' '}
            <Link to='/about'>about</Link>{' '}
            <Link to='/Products'>Products</Link>{' '}
            <Link to='/Product'>Product</Link>{' '}
            <Routes>
                <Route path="/" element={ <Home /> } />
                <Route path="/about" element={<About />} />
                <Route path='/products' element={<Productes />} />
                <Route path='/product/:pid' element={<Product />} />
                <Route path='*' element={<Error />} />
            </Routes>
        </Router>
    )
}

export default Ap;

