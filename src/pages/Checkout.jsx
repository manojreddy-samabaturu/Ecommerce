import React, { useState } from 'react'
import { FaAngleDoubleUp, FaAngleDown, FaAngleUp } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
const Checkout = ({setOrder}) => {
    const[billingtoggle ,setBillingToggle] =useState(true)
    const[shippingtoggle ,setShippingToggle] =useState(true)
    const[paymenttoggle ,setPaymentToggle] =useState(true)
    const[paymentMethod , setPaymentMethod] =useState("cod")
    
    const [shippingInfo ,setShippingInfo] = useState({
        address: "",
        city:'',
        zip:''
    })

    const cart = useSelector(state => state.cart)

    const navigate = useNavigate()
    
    const handleOrder = () =>{
        const newOrder = {
            products: cart.products,
            orderNumber : "123445566",
            shippingInformation: shippingInfo,
            totalPrice: cart.totalPrice

        }
        setOrder(newOrder)
        console.log(newOrder);
    
        
        navigate('/orderConfirmation')
    }

  return (
    <>
    <div className='container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24'>
    
            <h3 className='text-2xl font-semibold mb-4  '> CheckOut</h3>
            <div className='flex flex-col md:flex-row justify-between space-x-10 mt-8'>
                <div className='md:w-2/3'>
                    
                   <div className='border p-2 mb-6'>
                    <div className='flex items-center justify-between'
                    onClick={()=> setBillingToggle(!billingtoggle)}
                    >
                        <h3 className='text-lg font-semibold mb-2'>
                             Billing Information
                             </h3>
                        {billingtoggle ? <FaAngleDown/> : <FaAngleUp/> }
                    </div>
                    <div className={`space-y-4 ${billingtoggle ? "" : "hidden"}`}>
                        <div>
                            <label className='block text-gray-700'>Name</label>
                            <input type="text"  name='name' 
                            placeholder='Enter name'
                            className='w-full px-3 py-2 border rounded'
                            />
                        </div>
                    
                    
                        <div>
                            <label  className='block text-gray-700'>Email</label>
                            <input type="email"  name='email' 
                            placeholder='Enter Email'
                            className='w-full px-3 py-2 border rounded'/>
                        </div>
                    
                    
                        <div>
                            <label  className='block text-gray-700'>phone</label>
                            <input type="text"  name='phone' 
                            placeholder='Enter phone number'
                            className='w-full px-3 py-2 border rounded' />
                        </div>
                    </div>
                    {/* <div>
                        <h3></h3>
                    </div>
                    <div>
                        <h3></h3>
                    </div> */}
                   </div>
                    <div className='border p-2 mb-6'>
                    <div className='flex items-center justify-between'
                    onClick={()=> setShippingToggle(!shippingtoggle)}
                    >
                        <h3 className='text-lg font-semibold mb-2'>
                             Shipping Information
                             </h3>
                        {shippingtoggle ? <FaAngleDown/> : <FaAngleUp/> }
                    </div>
                    <div className={`space-y-4 ${shippingtoggle ? "" : "hidden"}`}>
                        <div>
                            <label className='block text-gray-700'>Address</label>
                            <input type="text"  name='address' 
                            placeholder='Enter Address'
                            className='w-full px-3 py-2 border rounded'
                            onChange={(e)=> setShippingInfo({...shippingInfo ,address : e.target.value})}
                            />
                        </div>
                    
                    
                        <div>
                            <label  className='block text-gray-700'>City</label>
                            <input type="text"  name='city' 
                            placeholder='Enter City'
                            className='w-full px-3 py-2 border rounded'
                            onChange={(e)=> setShippingInfo({...shippingInfo ,city: e.target.value})}
                            />
                        </div>
                    
                    
                        <div>
                            <label  className='block text-gray-700'>Zip Code</label>
                            <input type="text"  name='zip code' 
                            placeholder='Enter Zip Code'
                            className='w-full px-3 py-2 border rounded'
                            onChange={(e)=> setShippingInfo({...shippingInfo ,zip : e.target.value})}
                            />
                        </div>
                    </div>
                    {/* <div>
                        <h3></h3>
                    </div>
                    <div>
                        <h3></h3>
                    </div> */}
                   </div> <div className='border p-2 mb-6'>
                    <div className='flex items-center justify-between'
                    onClick={()=> setPaymentToggle(!paymenttoggle)}
                    >
                        <h3 className='text-lg font-semibold mb-2'>
                            Payment Method
                             </h3>
                        {paymenttoggle ? <FaAngleDown/> : <FaAngleUp/> }
                    </div>
                    <div className={`space-y-4 ${paymenttoggle ? "" : "hidden"}`}>
                       
                        <div className='flex items-center mb-2'>
                            <input type="radio"  name='payment' 
                            checked = {paymentMethod === "cod"}

                            onChange={()=> setPaymentMethod("cod")}
                            
                            
                            />
                            <label className='block text-gray-700 ml-2'> cash on Delivery</label>
                        </div>
                    
                    
                        <div className='flex items-center mb-2'>
                            <input type="radio"  name='payment'
                            
                             checked = {paymentMethod === "dc"}

                            onChange={()=> setPaymentMethod("dc")}
                            
                           />
                            <label  className='block text-gray-700 ml-2'>Debit card</label>
                        </div>
                        {paymentMethod === "dc"  && (
                            <div className='bg-gray-100 p-4 rounded-lg mb-4'>
                               <h3> Debit Card Information</h3>
                               <div className='mb-4'>
                                <label htmlFor="" className='block text-gray-700'>Card Number</label>
                                <input type="text" 
                                placeholder='Enter Card Number'
                                 className='w-full px-3 py-2 border rounded'
                                />
                               </div>
                               <div className='mb-4'>
                                <label htmlFor=""  className='block text-gray-700'>Card Holder Name</label>
                                <input type="text" 
                                placeholder='Enter Name'
                                 className='w-full px-3 py-2 border rounded'/>
                               </div>
                               <div className='flex justify-between mb-4' >
                                <div className='mb-4'>
                                    <label htmlFor="" className='block text-gray-700'>Expire Date</label>
                                    <input type="text" 
                                    placeholder='Enter Expire Date'
                                     className='w-full px-3 py-2 border rounded'/>
                                </div>
                                <div className='mb-4'>
                                    <label htmlFor="" className='block text-gray-700'> CVV</label>
                                    <input type="text"
                                    placeholder='Enter Cvv'
                                     className='w-full px-3 py-2 border rounded' />
                                </div>
                               </div>
                             </div>
                        )}
                    
                    
                       
                    </div>
                    {/* <div>
                        <h3></h3>
                    </div>
                    <div>
                        <h3></h3>
                    </div> */}
                   </div>
                     


                </div>
                
              <div className='md:w-1/3 bg-white p-6 rounded-lg shadow-md border '>

                <h3 className='text-lg font-extrabold mb-4'>Order Summary </h3>
                <div className='space-y-4'>
                    {cart.products.map( product => (
                        
                    <div key={product.id} className='flex justify-between'>
                        <div className='flex items-center'>
                           <img src={product.image} alt=""
                           className='w-16 h-16 object-contain rounded'
                           />
                           <div className='ml-4'>
                            <h4 className='text-md font-semibold'>{product.title}</h4>
                            <p className='text-gray-600'>
                                &{product.price} X {product.quantity}</p>
                           </div>
                        </div>
                        <div className='text-gray-800'>
                            ${product.price * product.quantity}
                        </div>
                    </div>
                    ))}
                   
                </div>
                <div className='mt-4 border-t pt-4'>
                    <div className='flex justify-between'>
                        <span>Total Price:</span>
                        <span className='font-semibold'>${cart.totalPrice.toFixed(2)}</span>
                    </div>
                </div>
                <button
                className='w-full bg-red-600 text-white py-2 mt-6 hover:bg-red-800'
                   
                onClick={handleOrder}

                >Place Order</button>


              </div> 
            </div>
    </div>
    </>
  )
}

export default Checkout
