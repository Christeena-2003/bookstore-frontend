import React, { useContext } from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { Card } from "flowbite-react";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { getAllBooksAPI } from '../../services/allAPIs';
import { searchContext } from '../../context/SearchContextShare';

function AllBooks() {

const{searchKey,setSearchKey}=useContext(searchContext)
console.log(searchKey);

  const [token,setToken]=useState('')
 

const [allBooks,setAllBooks]=useState([])
const[tempData,setTempData]=useState([])

  // 1.define a function to call 
  const getAllBooks=async(searchKey)=>{
    const reqHeader = {
          Authorization : `Bearer ${token}`
        }
    try{

  const response = await getAllBooksAPI(searchKey,reqHeader)
  console.log(response);
  setAllBooks(response.data)
  setTempData(response.data)

    }catch(err){
      console.log("Error"+err);
     
    }
  }
// console.log(allBooks);

const handleFilter=(value)=>{
  console.log(value);
  console.log(tempData.filter(item=>(item.category)==value));
  setAllBooks(tempData.filter(item=>(item.category).toLowerCase().trim()==value.toLowerCase().trim()))
}
   useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
    getAllBooks(searchKey)
  },[token,searchKey])
// console.log(token);
  return (
    <>
   <Header/>
   {
    token ? <>
    <h1 className='text-center mt-20 mb-5 text-4xl'>Collections</h1>
   <section className='flex justify-center items-center'>
            
            <input onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder='Search'  /> 
            <Button className='!bg-amber-950'>Search</Button>
   </section>
   <section className='p-20'>
            <div class="flex ...">
  
  <div class="w-64 flex-none ...">
      <h1>Filters</h1>
      <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('Literary Fiction')} name="filter" id="" />
        <label htmlFor=""> Literary Fiction</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('Philosophy')} name="filter" id="" />
        <label htmlFor=""> Philosophy</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('Thriller')} name="filter" id="" />
        <label htmlFor="">Thriller</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('Romance')} name="filter" id="" />
        <label htmlFor=""> Romance</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('Horror')} name="filter" id="" />
        <label htmlFor=""> Horror</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('Auto/Biography')} name="filter" id="" />
        <label htmlFor=""> Auto/Biography</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('Self-Help')} name="filter" id="" />
        <label htmlFor=""> Self-Help</label>
      </div>
      <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('Politics')} name="filter" id="" />
        <label htmlFor=""> Politics</label>
      </div>

     
 <div className='my-3'>
        <input type="radio" onClick={()=>handleFilter('No-filter')} name="filter" id="" />
        <label htmlFor=""> No-filter</label>
      </div>
  </div>

  <div class="flex-1 ...">
      <div className='flex flex-wrap justify-evenly items-center'>
      
           {
            allBooks?
            allBooks.map(item=>(
               <Link to={`/viewBook/${item._id}`}>
              <Card
      className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
      imgAlt="Meaningful alt text for an image that is not purely decorative"
      style={{
        height:'450px',
        backgroundColor:'wheat'
      }}  
    >
      <img src={item.imageUrl} style={{height:'300px',width:'300px'}}  alt="" />
      <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {item.title}
      </h5>
      <p className="fs-2xl text-blue-700 dark:text-blue-400">
        {item.abstract}
      </p>
    </Card>
    </Link>
            ))
            :"API ERROR"
           }
       
       
      </div>

  </div>
</div>
   </section>
   </> :
<>
<section
  className="bg-cover bg-center h-screen flex flex-col items-center justify-center"
  style={{
    backgroundImage:
      "url(https://static.vecteezy.com/system/resources/thumbnails/035/775/584/small/ai-generated-books-on-bookshelf-in-library-back-to-school-concept-book-stack-in-the-library-and-blurred-bookshelf-ai-generated-free-photo.jpg)",
  }}
>
  <div className="bg-black bg-opacity-60 p-8 rounded-lg text-center flex flex-col items-center max-w-xl">
    <h1 className="text-white text-4xl font-bold mb-4">
      Login to Get Started
    </h1>

    <p className="text-gray-200 text-lg mb-6">
      Please log in first to access your account.  
      Once logged in, you can explore our wide collection of books,
      manage your reading list, and discover new knowledge.
    </p>

    <Link to="/login">
      <Button className=" !bg-white text-black  px-6 py-2 hover:!bg-gray-200 transition">
        Login
      </Button>
    </Link>
  </div>
</section>

</>
   }

   <BookStoreFooter/>
    </>
  )
}

export default AllBooks
