import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className='flex flex-col bg-slate-900 min-h-screen justify-center items-center p-10 gap-8'>
        <h1 className='font-bold text-4xl text-white'>Simple library</h1>
        <div className='flex flex-row gap-6'>
            <Link to={`/members`} 
            className='bg-slate-700 hover:bg-slate-800 text-white text-lg px-6 py-3 rounded-md transition-colors'>
                Go to members</Link>
            <Link to={`/books`} 
            className='bg-slate-700 hover:bg-slate-800 text-white text-lg px-6 py-3 rounded-md transition-colors'>
            Go to books</Link>
        </div>
    </div>
  )
}

export default HomePage