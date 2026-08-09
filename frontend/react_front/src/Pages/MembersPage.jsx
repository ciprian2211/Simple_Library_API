import React, { useEffect, useState } from 'react'
import MemberCard from '../Components/MemberCard'
import NavBar from '../Components/NavBar';

const MembersPage = () => {
    const [members,setMembers] = useState([]);
    const [errorMsg,setErrorMsg] = useState("");
    const loadMembers = async () =>{
        try{
          const response = await fetch(`${import.meta.env.VITE_API_URL}/members`);
          if(response.ok){
            const result = await response.json();
            setMembers(result);
          }
          else{
            const errorData = await response.json();
            setErrorMsg(errorData.message || errorData.error || "Failed to load members");
          }
        }
        catch(error){
          setErrorMsg("Network error occured.");
        }
      }
    useEffect(()=>{
      loadMembers();
    },[]);
    
    const handleSearch = async (query) =>{
      if(!query.trim()){
        loadMembers();
        return;
      }
      try{
        const response = await fetch(`${import.meta.env.VITE_API_URL}/members/search?email=${query}`);
        if(response.ok){
          const result = await response.json();
          setMembers(result);
        }
        else{
          setErrorMsg("Failed to search members.");
        }
      }
      catch(error){
        setErrorMsg("Network error occured.")
      }
    }

    const removeDeletedItem = (deletedId) =>{
      setMembers(prevItems => prevItems.filter(item =>(item.id)!==deletedId));
    }
  return (
    <div className='min-h-screen bg-slate-950 flex flex-col'>
        <NavBar currentPage="members" onSearch={handleSearch}/>
        <main className='p-8 max-w-7xl mx-auto flex-1 flex flex-col'>
          {errorMsg && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                    {errorMsg}
                </div>
            )}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {members.map((member) =>
                (<MemberCard 
                  key={member.id} 
                  member={member} 
                  onDeleteSuccess={removeDeletedItem}
                  />
                ))}
                {members.length === 0 && !errorMsg &&(
                  <p className='text-white text-lg'>No members found.</p>
                )}
            </div>
        </main>
    </div>
  )
}

export default MembersPage