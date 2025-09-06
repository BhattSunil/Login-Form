import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

export default function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate(); // Initialize navigate

    function registerFunction() {
        navigate('/register'); // Navigate to the register page
    }

    return (
        <div className="container">
            <div className="form-container">
                <div className="form-toggle">
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}>SignUP</button>
                </div>
                {isLogin ? (
                    <div className="form">
                        <h2>Login Form</h2>
                        <input type="email" placeholder='Email' />
                        <input type="password" placeholder='Password' />
                        <a className='forgot' href="#">Forgot Password?</a>
                        <button>Login</button>
                        <div className='signup'>
                            <a href="#" onClick={() => setIsLogin(false)}>SignUp Now</a>
                        </div>
                    </div>
                ) : (
                    <div className='form'>
                        <h2>SignUp Form</h2>
                        <input type="email" placeholder='Email' required />
                        <input type="password" placeholder='Password' />
                        <input type="password" placeholder='Confirm Password' />
                        <button>SignUp</button>
                        <button onClick={registerFunction}>Register</button> {/* Navigate to /register */}
                    </div>
                )}
            </div>
        </div>
    );
}
