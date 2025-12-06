import React, { useState } from "react";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Modal from '../components/Modal'
import Login from "./Login";
import Register from "./Register";
import { setSearchTerm } from "../redux/productSlice";

const Navbar = () => {

  const products = useSelector(state => state.cart.products)    // here we accesing data from store and from store to cartslice
  
  const [isModelOpen,setIsModelOpen] = useState(false)
  const [login,setLogin] = useState(true)
  const [search ,setSearch] = useState("")
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const openSignUp =()=>{
    setLogin(false)
    setIsModelOpen(true)
  }
  const openLogin =()=>{
    setLogin(true)
    setIsModelOpen(true)
  }
  
  const handleSearch = (e)=>{
    e.preventDefault()
    dispatch(setSearchTerm(search))
    navigate('/filter')

  }

  return (
    <>
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-16 lg:px-24
      py-4 flex justify-between items-center
      ">
        <div className="text-lg font-bold">
          <Link to="/"> e-shop </Link>
        </div>
        <div className="relative flex-1  mx-4">
          <form onSubmit={handleSearch} className="relative w-full" >
            <input type="text" placeholder="search product"
            className="w-full border py-2 px-4"
            onChange={(e)=> setSearch(e.target.value)}
            />
            <FaSearch  className="absolute top-3 right-3 text-red-500"/>
          </form>
        </div>
        <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative">
            <FaShoppingCart className="text-lg"/>
            {products.length > 0 && (
              <span className="absolute top-0 text-xs w-3 left-3 
                bg-red-600 rounded-full flex justify-center items-center text-white"
              
              >{products.length}</span>
            )}
            </Link>
            <button className="hidden md:block"
            onClick={()=> setIsModelOpen(true)}
            >                                            {/* if it is less than medium screen size login and regidter will be hidden */}
                Login|Register
            </button>
            <button className="block md:hidden">
                <FaUser />
            </button>
        </div>
      </div>

      <div className="flex items-center justify-center space-x-10 py-4 text-sm  font-bold ">
        <Link to="/" className="hover:underline">
        Home
        </Link>
        <Link to="/shop" className="hover:underline" >
        Shop
        </Link>
        <Link  to="/" className="hover:underline">
        Contact
        </Link>
        <Link to="/" className="hover:underline">
        About
        </Link>
      </div>
      <Modal isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
       {login ? <Login openSignUp={openSignUp}/> : <Register openLogin={openLogin}/>}
      </Modal>
      </nav>
    </>
  );
};

export default Navbar;
