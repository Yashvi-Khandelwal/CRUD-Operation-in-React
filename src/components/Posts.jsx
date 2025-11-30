import { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostAPI";
import { Form } from "./Form";
import "../App.css"

export const Posts = () => {

    const [data, setData] = useState([]);
      const [updateDataApi, setUpdateDataApi] = useState({});

    // console.log(getPost())  // ye hume promise return karega
    const getPostData = async () => {
        const res = await getPost();
        // console.log("api response",res)
        // console.log("api data",res.data)
        setData(res.data);
    }

    //kabhi bhi react mein kaam kar rhe toh data ko directly get nhi kar sakte hume useeffect ko use karna hoga
    useEffect(() => {
        getPostData()
    }, [])

// fnc to delete post
const handleDeletePost =async(id)=>{
    try {
            const res = await deletePost(id)
if(res.status === 200){
    const updatedPosts = data.filter((curElem)=>{
        return curElem.id !== id;
    });
    setData(updatedPosts)
}
        
    } catch (error) {
        console.log(error)
        
    }
}

// handle update post
  const handleUpdatePost = (curElem) => setUpdateDataApi(curElem);


    return (
        <>
        <section className="section-form">
            {/* form yaha nhi bana rahe uska alag se component bana rahe */}
            <Form 
            data={data} 
            setData={setData} 
            updateDataApi = {updateDataApi} 
            setUpdateDataApi ={setUpdateDataApi}
             /> 

        </section>
                <section className="section-post">
            <ol>
                {
                    data.map((curElem) => {
                        const { id, body, title } = curElem;
                        return (
                            <li key={id}>
                                <p>Posts : {title}</p>
                                <p>Body : {body}</p>
                                <button
                                onClick={()=> handleUpdatePost(curElem)}
                                >Edit
                                </button>
                                <button 
                                className="btn-delete"
                                onClick={()=> handleDeletePost(id)}
                                >Delete</button>
                            </li>
                        )

                    })
                }
            </ol>
        </section>
        </>

    )
}