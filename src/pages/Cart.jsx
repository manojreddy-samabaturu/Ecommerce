import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import EmptyCart from '../assets/images/emptycart.png'
import { FaTrashAlt } from 'react-icons/fa'
import Modal from '../components/Modal'
import ChangeAddress from '../components/ChangeAddress'
import { removeFromCart,incresaeQuantity,decresaeQuantity } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom'

const Cart = () => {
    const cart = useSelector((state => state.cart))
    const[address ,setAddress] = useState('main street ,0012')
    const [isModelOpen,setIsModelOpen] = useState(false)
    const dispatch =useDispatch()
    const navigate = useNavigate()

  return (
    <>
    <div className='container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24'>
        {cart.products.length >0 ?
    
        <div className='flex  items-centerx'>
            <div>
            <h3 className='text-2xl font-semibold mb-4  '>Shopping Cart</h3>
            <div className='flex flex-col md:flex-row justify-between space-x-10 mt-8'>
                <div className='md:w-2/3'>
                    <div className='flex justify-between border-b items-center mb-4 text-xs font-bold'>
                        <p>PRODUCTS</p>
                        <div className='flex space-x-8'>
                            <p>PRICE</p>
                            <p>Quantity</p>
                            <p>SubTotal</p>
                            <p>Remove</p>
                        </div>

                    </div>
                    <div>
                       {cart.products.map((item)=>(
                        <div
                        key={item.id}
                        className='flex items-center justify-between p-3 border-b'
                        >
                            <div className='md:flex items-center space-x-4'>
                                <img src={item.image}alt={item.title} 
                                className='w-16 h-16 object-contain rounded'
                                />
                                
                                <div className='flex-1 ml-4'>
                                    <h3 className='text-lg font-semibold'>{item.title}</h3>
                                    
                                </div>
                               
                            </div>
                            <div className='flex space-x-8 items-center '>
                                <p className='px-2'>${item.price}</p>
                                <div className='flex items-center justify-center border'>
                                    <button
                                    className='text-xl font-bold px-1.5 border-r'
                                    onClick={()=> dispatch(decresaeQuantity(item.id))}
                                    >-</button>
                                    <p className='text-xl px-2 '>{item.quantity}</p>
                                    <button
                                    className='text-xl font-bold px-1 border-l'
                                    onClick={()=> dispatch(incresaeQuantity(item.id))}
                                    >+</button>

                                </div>
                                <p>${(item.quantity * item.price).toFixed(2)}</p>
                                <button
                                className='text-red-500 hover:text-red-700'
                                >
                                    <FaTrashAlt 
                                   onClick={()=> dispatch(removeFromCart(item.id))} 
                                    />
                                </button>
                            </div>

                        </div>
                       )
                       )
                       } 
                    </div>
                   
                </div>
                
            </div>
            </div>

             <div className='md:w-1/3 bg-white p-6 rounded-lg shadow-md border '>
                       <h3 className='text-sm font-semibold mb-5'>CART TOTALS</h3> 
                       <div className='flex justify-between mb-5 border-b pb-1'>
                        <span className='text-sm'>Total Items:</span>
                        <span>{cart.totalQuantity}</span>
                       </div>
                       <div className='mb-4 border-b pb-2'>
                        <p> Shipping: </p>
                        <p className='ml-2'>Shipping to :  {""}
                        <span className='text-xs font-bold '>{address}</span>
                        </p>
                        <button
                        className='text-blue-500 hover:underline mt-1 ml-2 grid'
                        onClick={()=> setIsModelOpen(true)}
                        >change address </button>

                        </div>
                        <div className='flex justify-between mb-4'>
                            <span> totsl Price:</span>
                            <span>${cart.totalPrice}</span>
                        </div>
                        <button
                        className='w-full bg-amber-600 text-white py-2 hover:bg-red-600'
                        onClick={()=> navigate('/checkout')}
                        > proced to checkout</button>
                    </div>
               <Modal isModelOpen ={isModelOpen} setIsModelOpen={setIsModelOpen} 
               
               
               >  
               <ChangeAddress  setAddress={setAddress}  setIsModelOpen ={setIsModelOpen}/>   {/* passing as children  */}
               </Modal>   {/*  //props */}
         </div>
         :
         <div className='flex justify-center '>
            <img src={EmptyCart} alt=""  className='h-96'/>
            </div>
         
        
        }
    </div>
    </>
  )
}

export default Cart
