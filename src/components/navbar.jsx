import React from 'react'

const navbar = () => {
  return (
    <nav className='bg-slate-800 text-white flex justify-between items-center px-2 md:px-10 h-14'>
        <div className="logo font-bold text-2xl">
          <span className='text-green-500'>  &lt;</span>
          Pass
          <span className='text-green-500'>OP/&gt;</span>
          </div>
      <ul>
        <li className='flex gap-4'>
            <a className='hover:font-bold hover:bg-black hover:text-white hover:rounded-lg'  href="/">Home</a>
            <a className='hover:font-bold  hover:bg-black hover:text-white hover:rounded-lg' href="#">About</a>
            <a className='hover:font-bold  hover:bg-black hover:text-white hover:rounded-lg' href="#">Contact</a>
        </li>
      </ul>
    </nav>
  )
}

export default navbar
