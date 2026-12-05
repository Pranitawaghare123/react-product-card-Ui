import React from 'react'

const Card = (props) => {
    const {img,title,price,disc}=props;
  return (
     <div className="flex flex-col gap-2 w-[20%] h-[34%] text-center bg-gray-600 rounded-xl shadow-xl/30 pb-7">
        <img className="rounded-t-xl" src={img} alt="card-img" />
        <h3 className='text-gray-300 uppercase  text-xl font-bold'>{title}</h3>
         <h1 className='text-4xl font-extrabold text-purple-500'>${price}</h1>
         <p className='text-gray-300'>{disc}</p>   
      </div>
  )
}

export default Card
