import React, { useState, useEffect } from 'react';
import Header from '../component/Header';
import { Link, useNavigate } from 'react-router';
import axios from 'axios';
import { useContext } from 'react';
import { authContext } from '../App';


const Login = () => {
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  const {setToken} = useContext(authContext)

  useEffect(() => {
    if(localStorage.getItem("token")){
      navigate("/")
    }
  },[])

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      const response = await axios({
        method: "post",
        url: import.meta.env.VITE_BACKEND_URL + "/auth/login",
        data: {
          username: e.target.username.value,
          password: e.target.password.value
        }
      })

      const data = response.data

      if(data){
        setToken(data)
        navigate("/")
      }
    }catch(err){
      setMessage(err)
    }
  };

  return (
    <>
      <Header />
      <div className="flex items-center justify-center min-h-screen px-4 py-10">
        <div className="bg-gray-500 mt-10 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-7 w-full max-w-md sm:max-w-lg md:max-w-xl">
          <h1 className="text-white text-4xl sm:text-5xl font-bold text-center">Login!</h1>
          {message && <p className='text-red-800'>{message.message}</p>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
            <input
              name="username"
              type="text"
              placeholder="Username"
              className="px-5 py-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg"
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              className="px-5 py-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg"
              required
            />
            <button type="submit" className="bg-blue-600 py-4 rounded-xl text-white cursor-pointer font-medium hover:bg-blue-700 transition text-lg sm:text-xl">Login</button>
          </form>
          <span>
            Don’t have an account? Create one{" "}
            <Link className="border-b" to="/signup">Here</Link>
          </span>
        </div>
      </div>
    </>
  );
};

export default Login;
