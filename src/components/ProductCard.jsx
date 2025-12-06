import React, { useState, useEffect } from 'react';
import { FaStar } from 'react-icons/fa';
import { addToCart } from '../redux/cartSlice';
import { useDispatch } from 'react-redux';

const ProductCard = ({product}) => {
  /* const [getData, setData] = useState([]); // start with empty array

  useEffect(() => {
    const fetchData = async () => {
      
        let resp = await fetch('https://fakestoreapi.com/products');
        let data = await resp.json();
        console.log(data); // logs the products
        setData(data); // set only the products array
      
    };

    fetchData();
  }, []); // run once when component mounts */
      const dispatch = useDispatch()
     const handleAddToCart = (e , product)=>{
     e.stopPropagation()
      e.preventDefault()
      dispatch(addToCart(product))
      alert("product Added succesfully")

     }
  return (
    <>
    <div className='  bg-white p-4 shadow rounded relative border 
       trasnform transition-transform duration-300 hover:scale-105
    '>
      
      <img src={product.image} alt=""
      className='w-full h-48 object-contain mb-4'
      />
      <h3 className='text-lg font-semibold'>{product.title.slice(0,10)}...</h3>
      <p className='text-gray-500'>${product.price}</p>
      <div className='flex items-center mt-2'>
        <FaStar className='text-yellow-500'/>
        <FaStar className='text-yellow-500'/>
        <FaStar className='text-yellow-500'/>
        <FaStar className='text-yellow-500'/>
      </div>
      <div className='absolute bottom-4 right-2 flex items-center justify-center w-8 h-8 bg-red-600
      group text-white text-sm rounded-full hover:w-32 hover:bg-amber-600 transition-all
      '
      onClick={(e)=> handleAddToCart(e, product)}
      >
        <span className='group-hover:hidden'>+</span>
        <span className='hidden group-hover:block'>Add to cart</span>
      </div>
    </div>
    </>
    // <div>
    //   {getData.slice(0,5).map((item) => (
    //     <div key={item.id}>
    //       <h3>{item.title}</h3>
    //       <img src={item.image} alt="" />
    //       <p>{item.price}</p>
    //     </div>
    //   ))}
    // </div>
  );
};

export default ProductCard;