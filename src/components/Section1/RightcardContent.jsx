import React from 'react'

const RightcardContent = () => {
  return (
     < div className= 'absolute top-0 left-0 h-full w-full bg-[#0002] p-6 flex flex-col justify-between' >
        <h2 className='bg-white h-14 w-14 text-2xl font-bold rounded-full flex justify-center items-center '>1</h2>
      <div >
        <p className='text-lg leading-relaxed text-white mb-16'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Numquam, sequi deleniti. Magni eaque eveniet dolorem!</p>
        <div className='flex justify-between' >
          <button className='bg-blue-600 text-white px-6 py-2 rounded-4xl'>Satisfied</button>
          <button className='bg-blue-600 text-white px-3 py-2 rounded-4xl'><i class="ri-arrow-right-long-line"></i></button>
        </div>
      </div>
    </div>
  )
}

export default RightcardContent
