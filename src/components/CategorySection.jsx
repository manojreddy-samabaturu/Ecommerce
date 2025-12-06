import React from 'react'
import MenCategory from "../assets/images/MenImage.png"
import woMenCategory from "../assets/images/womenImage.png"
import KidsCategory from "../assets/images/kidsImage.png"

const CategorySection = () => {

    const categores =[
        {
            title:'Men',
            imageUrl: MenCategory
        },
        {
            title:'Women',
            imageUrl: woMenCategory
        },
        {
            title:'Kids',
            imageUrl: KidsCategory
        },
    ]
  return (
    <div className='container mx-auto grid grid-cols-1 md:grid-cols-3  gap-6 cursor-pointer'>
      {categores.map((item,index)=>(
        <div key={index} className='relative h-64 
        transition-transform duration-300 hover:scale-105 cursor-pointer
        '>
            <img src={item.imageUrl} alt=""  className='w-full h-full object-cover rounded-lg shadow-md '/>
            <div className='absolute top-19 left-14'>
            <p className='text-xl font-bold'>{item.title}</p>
            <p className='text-gray-600'>view All</p>
            </div>    
  
        </div>
         
         

// <style>
// @keyframes scroll {
//   0%   { transform: translateX(100%); }
//   100% { transform: translateX(-100%); }
// }

// .animate-scroll {
//   animation: scroll 10s linear infinite;
// }
// </style> */
      ))}

      {/* <div class="flex justify-center items-center h-screen bg-gray-900">
        <div class="overflow-hidden whitespace-nowrap">
          <span class="inline-block animate-scroll text-3xl text-white font-bold">
            this images allready contains text thats why text is not clearly visable
            </span>
            </div>
        </div> */}
    </div>
    
  )
}

 
export default CategorySection
