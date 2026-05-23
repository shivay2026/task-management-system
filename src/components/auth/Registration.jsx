import "../style.css"
import { Link } from "react-router-dom"
import { useState } from "react"
function Registration()
{
    const [formData, setFormData] = useState({
        first_name:"",
        last_name:"",
        email:"",
        username:"",
        password:"",
        cpassword:"",
    });
    const handlechange =(e) =>{
        setFormData({
            ...formData,
        [e.target.name]: e.target.value,

        });
    };
    return (
        <>
       <div className="login-container">

            <form className="login-form">
                <h2 className="login-title">Registration Form
                </h2>
                <div className="form-group">
                    <label>First Name</label>
                    <input type="input" name="first_name" value={formData.first_name} onChange = {handlechange} className="input-field" placeholder="Enter First Name"/>

                </div>
                <div className="form-group">
                    <label>Last Name</label>
                    <input type="input" name="last_name" className="input-field" placeholder="Enter Last Name" value={formData.last_name} onChange={handlechange}/>

                </div>
                 <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" className="input-field" placeholder="Enter Email" value={formData.email} onChange={handlechange}/>

                </div>
                <div className="form-group">
                    <label>User Name</label>
                    <input type="input" name="username" className="input-field" placeholder="Enter User Name" value={formData.username} onChange={handlechange}/>

                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" name="password" className="input-field" placeholder="Enter Password" value={formData.password} onChange={handlechange}/>

                </div>

                 <div className="form-group">
                    <label>Confirm Password</label>
                    <input type="password" name="cpassword" className="input-field" placeholder="Enter  Confirm Password" value={formData.cpassword} onChange={handlechange}/>

                </div>
                <button type="submit" className="login-btn">
          Register
        </button>
        <p>
    If you are registered?{" "}
    <Link to="/login">Login Here</Link>
  </p>
                </form>

       </div>
        </>
    )
}

export default Registration