import { useState } from "react";
import "../style.css"

import { Link } from "react-router-dom";

const  Login =() =>{

    const [formData, setFormData] = useState(
        {
            email: "",
            password: "",
        }
    );
    const handlechange= (e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.vale,

        });

    };
    return(
        <div className="login-container">

            <form className="login-form">
                <h2 className="login-title">Login Form
                </h2>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handlechange}
                        className="input-field"
                    />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handlechange} className="input-field"/>

                </div>
                 <button type="submit" className="login-btn">
          Login
        </button>
        <p>
    If you are not registered?{" "}
    <Link to="/register">Register Here</Link>
  </p>

            </form>

            

        </div>

    )

};

export default Login;