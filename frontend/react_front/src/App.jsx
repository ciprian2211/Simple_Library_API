import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'
import './css/App.css'
import BooksPage from './Pages/BooksPage'
import MembersPage from './Pages/MembersPage'
import AddComponent from './Components/AddComponent'
import AddPage from './Pages/AddPage'
import EditPage from './Pages/EditPage'
import HomePage from './Pages/HomePage'

function App() {


  return (
    <main>  
      <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/books' element={<BooksPage/>}/>
          <Route path='/members' element={<MembersPage/>}/>
          <Route path='/:type/add' element={<AddPage/>}/>
          <Route path='/:type/edit/:id' element={<EditPage/>}/>
      </Routes>
    </main>
  )
}

export default App
