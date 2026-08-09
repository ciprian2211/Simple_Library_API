import React, { useState } from 'react'
import { Link } from 'react-router-dom'
const NavBar = ({currentPage,onSearch}) => {
  const [searchQuery,setSearchQuery] = useState("");
  const handleSubmit= (e) =>{
      e.preventDefault();
      if(onSearch){
        onSearch(searchQuery);
      }
  };
  return (
    <div className='flex flex-row justify-between p-6 bg-slate-800 m-2 rounded-md '>
           <Link to={`/`} className='bg-slate-600 p-2 hover:bg-slate-700 m-2 rounded-md text-white'>Home</Link>
            <form onSubmit={handleSubmit}>
                <input 
                  type={currentPage === 'members'? "text" : "text"} 
                  className='p-2 rounded-l-md border-none focus:outline-none focus:ring-2 focus:ring-blue-500' 
                  placeholder={currentPage === 'members' ? "Search by email" : "Search by title"}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className='bg-slate-600 p-2 hover:bg-slate-700 m-2 rounded-md text-white'>Search</button>
            </form>
          <div className='flex justify-between'>
           <Link to={currentPage ==='members' ? '/books' : '/members'} 
           className='bg-slate-600 p-2 hover:bg-slate-700 m-2 rounded-md text-white'>{currentPage === 'members' ? 'Books' : 'Members'}</Link>
           <Link to={`/${currentPage}/add`} 
           className='bg-slate-600 p-2 hover:bg-slate-700 m-2 rounded-md text-white'>Add</Link>
        </div>
    </div>
  )
}

export default NavBar