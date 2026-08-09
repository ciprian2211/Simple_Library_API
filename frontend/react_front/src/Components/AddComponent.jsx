import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const AddComponent = ({ initialData, isEdit }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(initialData || {});
    const [errorMsg, setErrorMsg] = useState("");
    const { type, id } = useParams();

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        try {
            const url = isEdit ? `${import.meta.env.VITE_API_URL}/${type}/${id}` : `${import.meta.env.VITE_API_URL}/${type}`;
            const method = isEdit ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                navigate(`/${type}`);
            } else {
                const errorData = await response.json();
                setErrorMsg(errorData.message);
            }
        } catch (error) {
            setErrorMsg("Network error occured.")
        }
    }
  return (
    <div className="bg-slate-800 p-8 rounded-lg shadow-md w-full max-w-md mx-auto mt-10">
        <h2 className='text-2xl text-white font-bold mb-6 capitalize'>
            {isEdit ? 'Edit' : 'Add new'} {type.slice(0, -1)}
        </h2>
        {errorMsg && (
            <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6'>
                {errorMsg}
            </div>
        )}

        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            {type === 'members' && (
                <>
                    <input 
                        type="text" 
                        name="firstName"  
                        placeholder='First name'
                        required
                        value={formData.firstName || ''}
                        onChange={handleChange}
                        className='p-3 rounded-md bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-slate-500'
                    />
                    <input 
                        type="text" 
                        name="lastName"  
                        placeholder='Last name'
                        required
                        value={formData.lastName || ''}
                        onChange={handleChange}
                        className='p-3 rounded-md bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-slate-500'
                    />
                    <input 
                        type="email" 
                        name="email"  
                        placeholder='Email address'
                        required
                        value={formData.email || ''}
                        onChange={handleChange}
                        className='p-3 rounded-md bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-slate-500'
                    />
                </>
            )}

            {type === 'books' && (
                <>
                    <input 
                        type="text" 
                        name="title"  
                        placeholder='Book title'
                        required
                        value={formData.title || ''}
                        onChange={handleChange}
                        className='p-3 rounded-md bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-slate-500'
                    />
                    <input 
                        type="text" 
                        name="author"  
                        placeholder='Author'
                        required
                        value={formData.author || ''}
                        onChange={handleChange}
                        className='p-3 rounded-md bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-slate-500'
                    />

                    <input 
                        type="text" 
                        name="isbn"  
                        placeholder='ISBN'
                        required
                        value={formData.isbn || ''}
                        onChange={handleChange}
                        className='p-3 rounded-md bg-slate-700 text-white border border-slate-600 focus:outline-none focus:border-slate-500'
                    />
                </>
            )}
            <button 
                type="submit" 
                className='mt-4 bg-slate-600 p-3 rounded-md text-white font-semibold hover:bg-slate-700 transition disabled:opacity-50'
            >
                {isEdit ? 'Update' : 'Save'} {type.slice(0, -1)}
            </button>
        </form>
    </div>
  )
}

export default AddComponent