

import { useEffect, useState } from "react";
import API from "../api/api"
import Loader from "../components/loader";
import toast from "react-hot-toast";
import { Link, Navigate } from "react-router-dom";


function Home () {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    },[])

    const fetchData = async () => {
        try {
            const res = await API.get("/users")
            setUsers(res.data);
            setLoading(false);
        } catch (error) {
            console.log("fetching some error", error);
        }
        
    }

    const deleteUser = async (id) => {
        await API.delete(`/delete/user/${id}`)
            .then((response)=> {
                setUsers((prevUser)=> prevUser.filter(user => user._id !== id))
                toast.success(response.data.message, {position: "top-right"})
                
            }).catch((error)=> {
                console.log(error)
            })
    }

    if (loading) return <Loader />

    return (
        <div className='container d-flex justify-content-start flex-wrap  '>
           

                {users.length === 0 ? (
                    <div className='noData'>
                        <h3>
                            No Data to Display.
                        </h3>
                        <p>Please add New User</p>
                    </div>
                ) : ( users.map((user)=> {
                    return(

                        <div className="card m-3  " key={user._id} style={{width: "25rem", borderRadius: "15px", border:"2px solid black", boxShadow:"2px 2px 5px 5px"}}>
                            <div className="card-body"  >
                                <h5 className="card-title"  >  {user.name}</h5>
                                <h6 className="card-subtitle mb-2 text-body-secondary" >{user.email}</h6>
                                <p className="card-text" >{user.address}</p>
                                
                                <Link to={`/update/user/${user._id}`} type="button" className="btn btn-outline-primary">Edit</Link>
                                
                                <button onClick={() => deleteUser(user._id)} className="btn btn-outline-danger ms-2">Delete</button>
                            </div>
                        </div>
                    )
                    
                }))
            
                    
        
           } 
           </div>
    );
}

export default Home;