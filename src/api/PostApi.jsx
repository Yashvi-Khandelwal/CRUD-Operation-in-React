import axios from "axios";

const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"
}); // instance
/**
 Instance ka simple matlab hota hai:
➡️ Kisi cheez ka apna alag object (copy) jisme custom settings ho sakti hain.
Programming me instance = object.

Instance = kisi cheez ka actual example jo memory me exist karta hai.
(jaise cup ka actual piece, car ka actual object, axios ka actual object)

Axios Instance (custom copy)
Iski apni baseURL, headers, interceptors, timeout, etc. ho sakti hain
Ye baaki Axios requests ko affect nahi karta

const api = axios.create({
  baseURL: "https://example.com/api",
  timeout: 5000,
  headers: { "Authorization": "Bearer token" }
});
 */

// aab hum alag alag fnc bana k methods use karenge
export const getPost = () =>{
    return api.get("/posts");
}

// delete method
export const deletePost = (id)=>{
  return api.delete(`/posts/${id}`)
}

//post method
export const postData = (post) =>{ //ye post vo hai jo data hum de rahe yani jo data hume add krna h vo
  return api.post("/posts", post);
}

// put method --> tab use hoga jab hume sab mein change karna hai
// patch method --> jab hume sab mein nhi kuch mein changes karna hai 

//put method
export const updateData = (id, post) => {
  return api.put(`/posts/${id}`, post);
};