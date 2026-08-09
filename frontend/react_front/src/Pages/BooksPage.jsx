import React, { useEffect, useState } from 'react'
import NavBar from '../Components/NavBar'
import BookCard from '../Components/BookCard';

const BooksPage = () => {
  const [books,setBooks] = useState([]);
  const [errorMsg,setErrorMsg] = useState("");
  const [showAvailableOnly,setShowAvailableOnly] = useState(false);

  const loadAvailableBooks = async () =>{
    try{
      const response = await fetch(`${import.meta.env.VITE_API_URL}/books/available`);
      if(response.ok){
        const result = await response.json();
        setBooks(result);
      }
      else {
        setErrorMsg("Failed to load available books");
      }
    }
    catch(error){
      setErrorMsg("Network error occured.")
    }
  }
  const handleAvailableToggle = (e) =>{
    const isChecked = e.target.checked;
    setShowAvailableOnly(isChecked);

    if(isChecked){
      loadAvailableBooks();
    }
    else{
      loadBooks();
    }
  }
  const loadBooks = async () =>{
      try{
        const response = await fetch(`${import.meta.env.VITE_API_URL}/books`);
        if(response.ok){
          const result = await response.json();
          setBooks(result);
        }
        else{
          const errorData = await response.json();
          setErrorMsg(errorData.message || errorData.error || "Failed to load books");
        }
      }
      catch(error){
        setErrorMsg("Network error occured.");
      }
    }
  useEffect(()=>{
      loadBooks();
  },[]);

  const handleSearch = async (query) =>{
      if(!query.trim()){
        loadBooks();
        return;
      }
      try{
        const response = await fetch(`${import.meta.env.VITE_API_URL}/books/search?title=${query}`);
        if(response.ok){
          const result = await response.json();
          setBooks(result);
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
      setBooks((prevItems) => prevItems.filter(item => item.id !== deletedId));
    }
  return (
    <div className='min-h-screen bg-slate-950 flex flex-col'>
      <NavBar currentPage="books" onSearch={handleSearch}/>
      <main className='p-8 max-w-7xl mx-auto flex-1 flex flex-col'>
          {errorMsg && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                    {errorMsg}
                </div>
            )}
            <div className="flex items-center mb-6">
            <input 
                type="checkbox" 
                id="availableCheckbox"
                checked={showAvailableOnly}
                onChange={handleAvailableToggle}
                className="w-5 h-5 text-blue-600 bg-slate-700 border-slate-600 rounded cursor-pointer"
            />
            <label htmlFor="availableCheckbox" className="ml-3 text-lg font-medium text-white cursor-pointer">
                Show Available Books Only
            </label>
        </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {books.map((book) =>
                (<BookCard 
                  key={book.id}
                  book={book}
                  onDeleteSuccess={removeDeletedItem}
                />
                ))}
            </div>
        </main>
    </div>
  )
}

export default BooksPage