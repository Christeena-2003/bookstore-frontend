
import React from 'react'
import { Button, Drawer, DrawerHeader, DrawerItems, Label, Textarea, TextInput } from "flowbite-react";
import { useState,useEffect } from "react";
import { HiEnvelope } from "react-icons/hi2";
import { FaUserEdit } from "react-icons/fa";
import { getUserDataAPI, updateUserAPI } from '../../services/allAPIs';

function EditProfile() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);
   const [token,setToken]=useState('')
    
  
   
   
    // 1.create a state to hold user details
     const [detailsUser,setDetailsUser]=useState({
      username:"",
      password:"",
      cpassword:"",
      bio:"",
      profile:""
    })

    //3. to hold url
    const [preview,setPreview]=useState('')

    const handleFileUpload=(e)=>{
    //4 file format for uploading image
 console.log(e.target.files[0]);

 // 5 image file to url
 const url = URL.createObjectURL(e.target.files[0])
 console.log(url);

 //6 used to disply book on the form
 setPreview(url)
 
setDetailsUser({...detailsUser,profile:e.target.files[0]})
    }
const handleUpdate= async()=>{
  console.log(detailsUser);
  const{username,password,cpassword,bio,profile}=detailsUser
  try{
  //header

  const reqHeader={
    Authorization:`Bearer ${token}`
  }
  
  const reqBody=new FormData()

  for(let key in detailsUser){
    reqBody.append(key,detailsUser[key])
  }

  const result=await updateUserAPI(reqBody,reqHeader)
  console.log(result);
  if(result.status==200){
    alert(result.data.message)
  }
  else{
        alert(result.data)

  }
  }
  catch(err){
    console.log("error"+err);
    
  }
  }

  const getUser=async()=>{
     const reqHeader={
    Authorization:`Bearer ${token}`
  }
      try{
          const result=await getUserDataAPI(reqHeader)
          console.log(result);
          setDetailsUser(result.data)
      }
      catch(err){
        console.log("ERROR"+err);
        
      }
  }

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const userData = JSON.parse(sessionStorage.getItem("detailsUser"))
    if (token) {
      setToken(token);
      setDetailsUser(userData)
    }
  }, []);
  
  useEffect(() => {
    if (token) {
      getUser();
    }
  }, [token]);
  
  return (
    <div>
    
   <Button onClick={() => setIsOpen(true)}   className='me-35 !bg-amber-950 border-2'><FaUserEdit /></Button>
   
      <Drawer open={isOpen} onClose={handleClose} className='!bg-amber-950'>
        <DrawerHeader title="Update Profile"  />
        <FaUserEdit className='text-amber-950'/>
        <DrawerItems>
          <form action="#">
            <div className='relative'>
               <label htmlFor="uploading">
              
                            {/*  2 take input values using onchange */}
              
                            <input   onChange={(e)=>handleFileUpload(e) }  type="file"  name="uploading" id="uploading" hidden/>
                            <img 
                            src={
                preview
                  ? preview
                  : detailsUser?.profile
                  ? `${serverURL}/uploads/${detailsUser.profile}`
                  : "https://static.vecteezy.com/system/resources/thumbnails/005/544/718/small/profile-icon-design-free-vector.jpg"
              }
              
                            alt="Profile"
                            className="w-full h-full rounded-full object-cover border border-gray-300"
                          />
                          <div id="uploading" className='absolute bottom-2 right-2 bg-white text-white p-2 rounded-full hover:bg-gray-200 transition"'><FaUserEdit className='text-amber-950'/></div >
                          {/* <div id="uploading" className="absolute bottom-2 right-2 bg-yellow-400 text-white p-2 rounded-full hover:bg-yellow-500 transition">
                            ✏️
                          </div> */}
                          </label>
              {/* {
                token?
                <img src={detailsUser.profile} alt=""  referrerPolicy='no-referrer' width={'160px'} className='rounded-full shadow-2xl ms-15'/>
                :
                <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8dXNlcnN8ZW58MHx8MHx8&w=1000&q=80" alt=""  className='rounded-full shadow-2xl ms-15 ' width={'160px'}/>
              } */}
                
              

            </div>
            <div className="mb-6 mt-3">
              <Label  className="mb-2 block">
                 Your Name
              </Label>
             <TextInput
            value={detailsUser?.username}
            onChange={(e)=>setDetailsUser({...detailsUser,username:e.target.value})}
                type='text'
                placeholder='Your Name'
                style={{backgroundColor:'wheat',color:'black'}}/>
            </div>
            <div className="mb-6">
              <Label htmlFor="subject" className="mb-2 block">
                Password
              </Label>
              <TextInput id="subject" value={detailsUser?.password}
            onChange={(e)=>setDetailsUser({...detailsUser,password:e.target.value})} type='password' name="subject" style={{backgroundColor:'wheat',color:'black'}} />
            </div>
             <div className="mb-6">
              <Label htmlFor="subject" className="mb-2 block">
               Confirm Password
              </Label>
              <TextInput id="subject" value={detailsUser?.cpassword}
            onChange={(e)=>setDetailsUser({...detailsUser,cpassword:e.target.value})} type='password' name="subject" style={{backgroundColor:'wheat',color:'black'}} />
            </div>
            <div className="mb-6">
              <Label htmlFor="message" className="mb-2 block">
                Designation 
              </Label>
              <Textarea id="message" value={detailsUser?.bio}
            onChange={(e)=>setDetailsUser({...detailsUser,bio:e.target.value})} name="message" placeholder="Book Store User" rows={4} style={{backgroundColor:'wheat',color:'black'}} />
            </div>
            <div className="mb-6 flex justify-evenly">
              <Button onClick={handleUpdate} type="submit" className='!text-amber-950 !bg-amber-50'>
               Update 
              </Button>
               <Button type="submit" className='!text-amber-950 !bg-amber-50' >
            Reset
              </Button>
            </div>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              <a href="mailto:info@company.com" className="hover:underline">
                fadedInk.com
              </a>
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              <a href="tel:2124567890" className="hover:underline">
                +91 212-456-7890
              </a>
            </p>
          </form>
        </DrawerItems>
      </Drawer>

      
    </div>
  )
}

export default EditProfile
