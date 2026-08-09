import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
const BookCard = ({book,onDeleteSuccess}) => {

  const[errorMsg,setErrorMsg] = useState("");
  //for instant update in case of borrow/return
  const [localBook,setLocalBook] = useState(book);
  //sync if the parent passes a new book(search)
  useEffect(()=>{
    setLocalBook(book);
  },[book]);
  const handleDelete = async () =>{
    const isConfirmed = window.confirm(`"Are you sure you want to delete" ${book.id}`);
    if(!isConfirmed) return;
    try{
      const response = await fetch(`${import.meta.env.VITE_API_URL}/books/${book.id}`,{
        method:'DELETE',
        headers:{
          'Content-type':'application/json'
        }
      })
      if(response.ok){
        onDeleteSuccess(book.id);
      }
      else{
        const errorData = await response.json();
        setErrorMsg(errorData.error);
      }
    }
    catch(error){
      console.error(error);
      setErrorMsg("Network error occured.")
    }
  }

  const handleBorrow = async () =>{
    const memberId = window.prompt("Enter the member id to borrow the book:");
    if(!memberId) return ; 
    try{
      const response = await fetch(`${import.meta.env.VITE_API_URL}/books/${localBook.id}/borrow/${memberId}`,{
        method:'PATCH'
      });
      if(response.ok){
        const updatedBook = await response.json();
        setLocalBook(updatedBook);
        setErrorMsg("");
      }
      else{
        setErrorMsg("Failed to borrow the book.");
      }
    }
    catch(error){
      setErrorMsg("Network error occured.");
    }
  }
  const handleReturn = async () =>{
    const isConfirmed = window.confirm("Are you sure you want to return the book?");
    if(!isConfirmed) return;

    try{
      const response = await fetch(`${import.meta.env.VITE_API_URL}/books/${localBook.id}/return`,{
        method:'PATCH'
      });
      if(response.ok){
        setLocalBook({...localBook,available:true,borrowedBy:null});
        setErrorMsg("");
      }
      else{
        setErrorMsg("Failed to return the book");
      }
    }
    catch(error){
      setErrorMsg("Network error occured.")
    }
  }
  return (
    <div className='flex h-full w-full'>
      <div className='flex flex-col w-full min-w-0'>
        <div className='bg-slate-800 rounded-lg border border-slate-950 shadow-inner flex flex-col h-full'>
          {errorMsg && (
            <div className='bg-red-100 text-red-700 p-2 text-sm text-center rounded-t-lg'>{errorMsg}</div>
          )}
          <div className='flex-1'>
          <h2 className='text-blue-500 p-2 m-2 text-lg font-bold line-clamp-2'>
            {localBook.title}
          </h2>
          <h3 className='text-blue-500 p-2 m-2'>
            Id: <span className='text-blue-300'>{localBook.id}</span>
          </h3>
          <h3 className='text-blue-500 p-2 m-2'>
            Email: <span className='text-blue-300'>{localBook.isbn}</span>
          </h3>
          <h3 className='text-blue-500 p-2 m-2'>
      Borrowed by: {!localBook.borrowedBy ? (
        <span className='text-blue-300'>No one</span>
      ) : (
        <span className='text-blue-300'> 
          {localBook.borrowedBy.firstName} {localBook.borrowedBy.lastName} (ID: {localBook.borrowedBy.id})
        </span>
      )}
    </h3>
          <h3 className='text-blue-500 p-2 m-2'>
            Available: {localBook.available ? 
            <span className='text-blue-300'>Yes</span> : <span className='text-blue-300'>No</span>}
          </h3>
          </div>
          <div className='px-3 pt-3'>
                {localBook.available ? (
    		 <button 
                    onClick={handleBorrow}
                    className='w-full py-2 text-white bg-green-600 hover:bg-green-700 rounded-full font-semibold transition-colors'>
                    Borrow Book
    		 </button>
                ) : (
    		 <button 
                    onClick={handleReturn}
                    className='w-full py-2 text-white bg-orange-500 hover:bg-orange-600 rounded-full font-semibold transition-colors'>
                    Return Book
    		 </button>
                )}
              </div>
          <div className='bg-slate-700 rounded flex flex-row p-3 m-2 justify-between'>
                      <Link to={`/books/edit/${book.id}`} 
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

export default BookCard