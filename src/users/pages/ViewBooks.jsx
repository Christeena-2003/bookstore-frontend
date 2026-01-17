import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { useParams } from 'react-router-dom'
import { paymentAPI, viewABooksAPI } from '../../services/allAPIs'
import {loadStripe} from '@stripe/stripe-js';

function ViewBooks() {
 const [token,setToken]=useState('')
 const [bookDetails,setBookDetails]=useState({})
  const params = useParams()
  console.log(params);// id: "6952bca138c631a8dda9e88a"
  const {id}=params


  const viewBook=async(id)=>{
    // Header
        const reqHeader = {
          Authorization : `Bearer ${token}`
        }
    try{
      const response = await viewABooksAPI(id,reqHeader)
      console.log(response);
      setBookDetails(response.data)
    }
    catch(err){
      console.log("Error",err);
      
    }
  }

const makePayment=async()=>{
  // alert('payment success')
  console.log(bookDetails);
  const stripe = await loadStripe('pk_test_51SpujwBoVGEMKlZ747C8Xc8xw1FTU966OwKk3FCL65fr2a01ZUTBPnFt2eEsak3hOXyBNzukfvim2XU4nOwMoc11009iWJMXLh');
  console.log(stripe);

  // Make api call
  // Header
        const reqHeader = {
          Authorization : `Bearer ${token}`
        }
        // reqbody
        const reqBody={
          bookData:bookDetails
        }
        try{
          const response =await paymentAPI(reqBody,reqHeader)
          console.log(response);
          const checkoutUrl = response.data.session.url;
          window.location.href=checkoutUrl; // redirect directly
          const  sessionId = response.data.sessionID;
          stripe.initCheckout({
            sessionId:sessionId
          });
          
        }
        catch(err){
          console.log("Error",err);
          
        }
}

  useEffect(()=>{
        const userToken = sessionStorage.getItem("token")
        if(userToken){
          setToken(userToken)         
        }
        
      },[])

      useEffect(()=>{
        if(token){
          viewBook(id)
        }
      },[token])
  return (
    <div>
        <Header/>
          <div className="flex justify-evenly flex-wrap p-20">
  <div className="w-1/3  ...">
    <img src={bookDetails.imageUrl}  alt="" />
  </div>
  <div className="w-2/3  ...">
  <h1> <b>Title</b>  :{bookDetails.title}</h1> <br />
  <h3><b>Author</b> :{bookDetails.author} </h3> <br />
  <h4><b>Price</b> : {bookDetails.price}/-</h4> <br/>
  <p><b>Description</b> : {bookDetails.abstract}</p>
     
        <div className=' flex items-center mt-5'>
          <Button>back</Button>
          <Button onClick={makePayment} className='ml-4'>Buy</Button>
        </div>
  </div>
  
</div>
        <BookStoreFooter/>
    </div>
  )
}

export default ViewBooks
