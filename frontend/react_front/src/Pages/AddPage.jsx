import React from 'react'
import AddComponent from '../Components/AddComponent'
import NavBar from '../Components/NavBar'
import { useParams } from 'react-router-dom'

const AddPage = () => {
    const {type} =useParams();
  return (
    <div className='min-h-screen bg-slate-950 flex flex-col'>
      <main className='p-8 max-w-7xl mx-auto flex-1 flex flex-col'>
          <AddComponent type={type} />
		  </main>
    </div>
  )
}

export default AddPage