
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Product = () => {
    const {pid} = useParams(); 
    const navigation = useNavigate(); 
    return (
        <div>
            Product no : {pid}

            <button style={{width: 150, height: 150, backgroundColor: 'red', color: 'white'}} onClick={() => {
                navigation(-1)
            }} >Back button</button>
        </div>
    )
}

export default Product;

