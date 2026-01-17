import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Function to call API endpoints
//1 Register User 
export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}

//2.login User 
export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}
//3.Googlelogin function 
export const googleLoginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}
// 4.Add Book Api
export const addBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}
// 5.GET all books api
export const getAllBooksAPI = async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/get-books?search=${searchKey}`,{},reqHeader)
}
// 6.GET Home books api
export const getHomeBooksAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/get-home-books`,{},{})
}
// 7.View a book API
export const viewABooksAPI = async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBook/${id}`,{},reqHeader)
}
// 8.Admin Get ALL Users API
export const getUserAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getUsers`,{},reqHeader)
}

// 9.admin update user
export const updateAdminAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-admin`,reqBody,reqHeader)
}
// 10.admin getuser
export const getAdminAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getadmin`,{},reqHeader)
}
// 11.update user profile
export const updateUserAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-user`,reqBody,reqHeader)
}
// 12.get user api profile
export const getUserDataAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/get-user`,{},reqHeader)
}
// 13.payment API
export const paymentAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makePayment`,reqBody,reqHeader)
}