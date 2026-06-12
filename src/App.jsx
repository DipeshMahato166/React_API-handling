import React from 'react'
import FetchAPI from './page/FetchAPI'
import { BrowserRouter,Routes,Route, Link} from "react-router-dom"
import SingleProduct from './page/SingleProduct'
import Home from './page/Home'
import Newapi from './page/Newapi'
import Newsingle from './page/Newsingle'
import Form from './page/Form'
import All from './context/All'
import Table from './table/Table'
import Update from './table/Update'

const App = () => {
  return (
    <div>
      
      <BrowserRouter>
      <Routes>
      
        <Route path='/' element={<Home/>}/>
        <Route path='/products' element={<FetchAPI/>} />
        <Route path='/products/:id' element={<SingleProduct/>} />
        
        <Route path='/new' element={<Newapi />} />
        <Route path='/new/:id' element={<Newsingle />} />
        <Route path='/form' element={<Form />} />
        <Route path='/all' element={<All />} />
        <Route path='/table' element={<Table />} />
           <Route path='/table/:id' element={<Update />} />

      </Routes>
      
      </BrowserRouter>

       
       </div>
  )
}

export default App