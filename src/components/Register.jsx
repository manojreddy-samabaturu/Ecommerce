import React from 'react'

const Register = ({openLogin}) => {
  return (
     <div>
        <h2 className='text-2xl font-bold mb-4'> Sign Up </h2>
        <form >
            
            <div className='mb-4 '>
                <label  className='block text-gray-700' htmlFor="">Name</label>
                <input type="text"  className='w-full px-3 py-2 border'
                placeholder='Enter Name'
                />
            </div>
            <div className='mb-4 '>
                <label  className='block text-gray-700' htmlFor="">Email</label>
                <input type="Email"  className='w-full px-3 py-2 border'
                 placeholder='Enter Email'
                />
            </div>
            <div className='mb-4 '>
                <label htmlFor="" className='block text-gray-700'>Password</label>
                <input type="Password"  className='w-full px-3 py-2 border'
                 placeholder='Enter Password'
                />
            </div>
            <div className='mb-4 '>
                <label htmlFor="" className='block text-gray-700'>Conform Password</label>
                <input type="Password"  className='w-full px-3 py-2 border'
                 placeholder=' ReEnter Password'
                />
            </div>
            
            <div className='mb-4'>
                <button type='submit' className='w-full bg-red-500 text-white py-2'>Register</button>
            </div>

        </form>
      <div className='text-center'>
        <span className='text-gray-700'> Already Have an Account? </span>
        <button className='text-red-200' onClick={openLogin}>Login</button>
      </div>
    </div>
  )
}

export default Register
