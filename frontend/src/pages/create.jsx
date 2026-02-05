
import { useState } from "react"
import API from"../api/api"
import toast from "react-hot-toast"
import { useNavigate, Link } from "react-router-dom";
import "./create.css";

function Create() {
    const users = {
        name: "",
        email: "",
        address: ""
    }
    const [user, setUser] = useState(users);
    const nevigate = useNavigate();

    const inputHandler = (e) => {
        const {name, value} = e.target;
        console.log(name,value);

        setUser({...user,[name]:value });
    }

    const submitForm = async (e) => {
        e.preventDefault();
        await API.post("/user/new", user)
            .then((response)=> {
                toast.success(response.data.message, {position: "top-right"});
                nevigate("/")
            })
            .catch((error)=> {
                console.log(error);
            })
        
    }
    return (
        <div className='addUser'>
            <Link
                to="/"
                type="button"
                class="btn  bg-primary text-white">
                <i className="fa-solid fa-backward"></i>
                &nbsp; Back
            </Link>
            <h3 className='text-center mb-4 '>Add New User</h3>
            <form action="" className='adduserForm offset-2' onSubmit={submitForm}>

                <div className='inputGroup col-8 mb-3'>
                    <label htmlFor="username" className="form-label">Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id='name'
                        onChange={inputHandler}
                        name='name'
                        autoComplete='off'
                        placeholder="enter your name" />

                </div>

                <div className="mb-3 inputGroup col-8">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        onChange={inputHandler}
                        name='email'
                        autoComplete='off'
                        placeholder="name@example.com" />
                </div>
                <div className='inputGroup col-8 mb-3'>
                    <label htmlFor="username" className="form-label">Address</label>
                    <textarea
                        type="text"
                        rows='2'
                        cols='50'
                        id='address'
                        onChange={inputHandler}
                        name='address'
                        className="form-control"
                        autoComplete='off'
                        placeholder="enter your address " >

                    </textarea>
                </div>
                <div className='inputGroup offset-3'>
                    <button type="submit" className="btn btn-info">Submit</button>
                </div>


            </form>

        </div>
    )
}


export default Create;