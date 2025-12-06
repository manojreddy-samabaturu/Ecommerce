import React from 'react'

const Login = ({openSignUp}) => {
  return (
    <div>
        <h2 className='text-2xl font-bold mb-4'> Login </h2>
        <form >
            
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
            <div className='mb-4  flex items-center justify-between'>
                <label htmlFor="" className='inline-flex items-center '>
                    <input type="checkbox" className='form-checkbox' />
                    <span className='ml-2 text-gray-700'>Remember Me</span>
                    <a href="" className='text-red-800 ml-35' > Forgot Password</a>
                </label>
            </div>
            <div className='mb-4'>
                <button type='submit' className='w-full bg-red-500 text-white py-2'>Login</button>
            </div>

        </form>
      <div className='text-center'>
        <span className='text-gray-700'> Don't Have an Account? </span>
        <button className='text-red-900 cursor-pointer' onClick={openSignUp}>Sign Up</button>
      </div>
    </div>
  )
}

export default Login
