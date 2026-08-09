import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const MemberCard = ({member,onDeleteSuccess}) => {
  const [errorMsg,setErrorMsg] = useState('');

  const handleDelete = async () =>{
    const isConfirmed = window.confirm(`"Are you sure you want to delete "${member.id}"?"`);
    if(!isConfirmed) return;

    try{
      const response = await fetch(`${import.meta.env.VITE_API_URL}/members/${member.id}`,
        {
          method:'DELETE',
          headers:{
            'Content-type':'application/json'
          }
        }
      )
      if(response.ok){
          onDeleteSuccess(member.id);
      }
      else{
        const result = await response.json();
        setErrorMsg(result.error);
        
      }
    }
    catch(error){
      console.error(error);
      setErrorMsg("Network failure!");
    }
  }
  return (
    <div className='flex h-full'>
      <div className='flex flex-col'>
        <div className='bg-slate-800 rounded-lg border border-slate-950 shadow-inner'>
          <h2 className='text-blue-500 p-2 m-2'>
            {member.firstName} {member.lastName}
          </h2>
          <h3 className='text-blue-500 p-2 m-2'>
            Id:{member.id}
          </h3>
          <h3 className='text-blue-500 p-2 m-2'>
            Email: {member.email}
          </h3>
          <div className='bg-slate-700 rounded flex flex-row p-3 m-2 justify-between'>
            <Link to={`/members/edit/${member.id}`} 
            className='px-8 py-2 bg-slate-500 text-white hover:bg-slate-600 rounded-full text-lg font-semibold transition-colors'>
                Edit
             </Link>
             <button onClick={handleDelete}
             className='px-8 py-2 text-white bg-red-600 hover:bg-red-700 rounded-full text-lg font-semibold transition-colors'>
                  Delete
             </button>
        </div>
        </div>
        
      </div>

    </div>

  )
}

export default MemberCard