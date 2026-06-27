import React, { useState, useEffect } from 'react'
import { FaCalendarAlt } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { useLocation, useNavigate } from 'react-router';

const Appointment = ({ doctor, title, place, date, time, id, status, onUpdate}) => {
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  const location = useLocation()
  const [showComponent, setShowComponent] = useState(true)
  const userId = sessionStorage.getItem("user_id");

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleReserve = async () => {
    if (userId && status !== "Reserved" ) {
      const appointmentData = {
        user_id: userId,
        appoint_id: id
      };

      try {
        const response = await fetch("http://127.0.0.1:5000/appointments/userchoice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(appointmentData),
        });
        const data = await response.json();
        if (response.ok && data.id) {
          setMessage({ status: "success", message: "Appointment Reserved" });
          onUpdate && onUpdate();
        } else {
          setMessage({ status: "fail", message: "This Appointment is already reserved" });
        }
      } catch (error) {
        setMessage({ status: "fail", message: "Network error. Please try again later" });
      }
    } else {
      status !== "Reserved" && navigate("/login");
    }
  };

  const handleDeleteUser = async () => {
    if (userId) {
      const appointmentData = {
        user_id: userId,
        appoint_id: id
      };
      try {
        const response = await fetch("http://127.0.0.1:5000/appointment/delete_appoint_user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(appointmentData),
        });
        const data = await response.json();
        if (response.ok) {
          setMessage({ status: "success", message: "Successfully Removed" });
          setShowComponent(false);
          onUpdate && onUpdate()
        } else {
          setMessage({ status: "fail", message: data.error || "failed to remove appointment" });
        }
      } catch (error) {
        setMessage({ status: "fail", message: "Network error. Please try again later" });
      }
    }
  };
  
  const handleDeleteAdmin = async () => {
    if (userId) {
      const appointmentData = {
        appoint_id: id
      };

      try {
        const response = await fetch("http://127.0.0.1:5000/appointment/delete_appoint", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(appointmentData),
        });
        const data = await response.json();
        if (response.ok && data.id) {
          setMessage({ status: "fail", message: "Failed to remove appointment" });
        } else {
          setMessage({ status: "success", message: "Successfully Removed" });
          onUpdate && onUpdate();
        }
      } catch (error) {
        setMessage({ status: "fail", message: "Network error. Please try again later" });
      }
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
          onClick={handleDeleteUser}
          >
            Delete Appointment
          </button>
        )}
        {location.pathname.includes("/appointments") && (
          <>
          <button
          className='md:text-2xl bg-red-600 p-3 rounded-xl text-white cursor-pointer font-medium hover:bg-red-700 transition'
          onClick={handleDeleteAdmin}
          >
            Remove Appointment
          </button>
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