import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { useContext } from 'react';
import { FaCalendarAlt } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { useLocation, useNavigate } from 'react-router';
import { authContext } from '../App';

const Appointment = ({ doctor, title, place, date, time, id, status}) => {
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  const location = useLocation()
  const [showComponent, setShowComponent] = useState(true)
  const {token, loadInfo, isAdmin} = useContext(authContext)

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleReserve = async () => {
    if(token){
      try{
        await axios({
          method: "put",
          url: import.meta.env.VITE_BACKEND_URL + "/hospital/reserve",
          headers: {
            token: token
          },
          data: {
            id: id
          }
        })

        setShowComponent(false)


        setMessage({
          status: "success",
          message: "appointment reserved!"
        })
      }catch(err){
        console.log(err)
      }
    }else{
      setMessage({
        status: "fail",
        message: "please login before reserving!"
      })
    }
  };

  const handleUnreserve = async () => {
    try{
      await axios({
        method: "put",
        url: import.meta.env.VITE_BACKEND_URL + "/hospital/unreserve",
        headers: {
          token: token
        },
        data: {
          id: id
        }
      })

      await loadInfo()
      setShowComponent(false)
      setMessage({
        status: "success",
        message: "appointment un-reserved!"
      })
    }catch(err){
      console.log(err);
    }
  };
  
  const handleDeleteAdmin = async () => {
      try{
        await axios({
          method: "delete",
          url: import.meta.env.VITE_BACKEND_URL + "/hospital/delete",
          headers: {
            token: token
          },
          data: {
            id: id
          }
        })

        setMessage({
          status: "success",
          message: "appointment deleted!"
        })
        setShowComponent(false)
      }catch(err){
        console.log(err);
      }
  }

  if(showComponent){
    return(
      <div className={`flex md:justify-between md:items-center flex-col md:flex-row gap-5 m-2 p-5 rounded-2xl border border-solid border-[#1E40AF] ${status === "Reserved" && "bg-gray-500/30"}`}>
      {message && (
        <div
          className={`fixed bottom-5 right-5 text-white px-6 py-3 rounded-lg shadow-lg text-center text-xl md:text-3xl transition-opacity duration-500 ease-out
            ${message.status === "success" ? "bg-green-600" : "bg-red-600"}`}
        >
          {message.message}
        </div>
      )}
      <div>
        <div className="flex flex-col">
          <span className="font-bold">{doctor}</span>
          <span className="text-xl text-black">{title} • {place}</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-20">
          <div className="flex items-center text-xl text-gray-700 gap-3 mt-3">
            <FaCalendarAlt />
            <span>{date}</span>
          </div>
          <div className="flex items-center text-xl text-gray-700 gap-3">
            <FaClock />
            <span>{time}</span>
          </div>
        </div>
      </div>
      <div className='flex gap-2'>
        {location.pathname.includes("/dashboard") && (
          <button
          className='md:text-2xl bg-red-600 p-3 rounded-xl text-white cursor-pointer font-medium hover:bg-red-700 transition'
          onClick={handleUnreserve}
          >
            un-reserve Appointment
          </button>
        )}
        {location.pathname.includes("/appointments") && (
          <>
          {
            isAdmin && (
              <button
                className='md:text-2xl bg-red-600 p-3 rounded-xl text-white cursor-pointer font-medium hover:bg-red-700 transition'
                onClick={handleDeleteAdmin}
                >
                  Delete Appointment
              </button>
            )
          }
          <button
            className={`md:text-2xl ${status === "Reserved" ? "bg-gray-600 hover:bg-gray-700" : "bg-blue-600 hover:bg-blue-700 cursor-pointer"} p-3 rounded-xl text-white font-medium transition`}
            onClick={handleReserve}
          >
            {status === "Reserved" ? "Already Reserved" : "Reserve an Appointment"}
          </button>
          </>
        )} 
      </div>
    </div>
    )
  }else{
    return <></>
  }
};

export default Appointment;