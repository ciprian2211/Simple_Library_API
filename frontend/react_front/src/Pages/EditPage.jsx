import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import AddComponent from '../Components/AddComponent'

const EditPage = () => {
    const { type, id } = useParams();
    const [initialData, setInitialData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/${type}/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setInitialData(data);
                } else {
                    setErrorMsg("Failed to fetch data.");
                }
            } catch (error) {
                setErrorMsg("Network error occurred.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [type, id]);

    return (
        <div className='min-h-screen bg-slate-950 flex flex-col'>
            <main className='p-8 max-w-7xl mx-auto flex-1 flex flex-col w-full'>
                {loading ? (
                    <p className="text-white text-center mt-10">Loading...</p>
                ) : errorMsg ? (
                    <p className="text-red-500 text-center mt-10">{errorMsg}</p>
                ) : (
                    <AddComponent initialData={initialData} isEdit={true} />
                )}
            </main>
        </div>
    )
}

export default EditPage