import React, { useEffect } from 'react'
import { Categories , Data } from '../assets/mockData'
// import reactLogo from "../assets/react.svg";
import Heroimage from "../assets/images/first1.jpg"
import Info from '../components/info'
import CategorySection from '../components/CategorySection'
import { useDispatch , useSelector } from 'react-redux';
import { setProducts   } from '../redux/productSlice';
import ProductCard from '../components/ProductCard'
import Shop from './Shop'




const Home = () => {

  const dispatch = useDispatch()
  const products = useSelector(state => state.product)    // it will take directly from store
 
   useEffect(()=>{
    dispatch(setProducts(Data))
   },[])

  return (
    <>
    <div className='bg-white mt-2 px-4 md:px-16 lg:px-24'>
      <div className='container mx-auto py-4 flex flex-col md:flex-row space-x-8'>
        <div className='w-full md:w-3/12 '>
            
                <div className='bg-red-600 text-white text-xs font-bold px-2 py-2.5 '>
                    SHOP BY CATAGORIES
                </div>
                <ul className='space-y-4 bg-gray-100 p-3 border'>
                {Categories.map((catagory,index)=>(
                   <li key={index} className='flex items-center text-sm font-medium'>
                    <div className='w-2 h-2 border  border-red-500 rounded-full mr-2'></div>
                     {catagory}
                   </li>
                ))}
            </ul>
         </div>
            
            <div className='max-w-full md:w-9/12 mt-1 md:md-0 h-96 relative'>
              {/* <img src={reactLogo} alt="Image Has to be Download" /> */}
              <img  src={Heroimage} alt="home Image"  className='h-full w-full'/>

              <div className='absolute top-16 left-8 '>
                <p className='text-pink-600 mb-4'>
                    Code With manoj Reddy
                </p>
                <h2 className='text-3xl font-bold text-orange-600'>Welcome To E-Shop</h2>
                <p className='text-xl mt-2.5 font-bold text-orange-600' >MILLIONS+ PRODUCTS</p>
                <button
               className=' bg-slate-600 px-3 py-1.5 text-3xl font-bold text-white mt-4
               hover:bg-red-700  transform transition-transform duration-300 hover:scale-105'
                >SHOP NOW</button>

              </div>
            </div>
        
      </div>
      <Info/>
      <CategorySection/>
     

      <div className='container mx-auto py-12'>
        <h2 className='text-2xl font-bold mb-6 text-center '> Top Produts </h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer'>
          {products.products.slice(0,5).map((product)=>(
            
            <ProductCard product={product}/>
              //  <div>
               
              //   {product.title}
              //   <img src={product.image} alt="" />

              //  </div>

          )
          
        
        )

          }
        </div>
      </div>
      <Shop/>
    </div>
    </>
    
  )
}

export default Home
