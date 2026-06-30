import React, { useEffect, useState } from 'react'
import Header from '../component/Header'
import { ImProfile } from "react-icons/im";
import { MdPlace } from "react-icons/md";
import Appointment from '../component/Appointment';
import { IoLogOutOutline } from "react-icons/io5";
import { MdAdminPanelSettings } from "react-icons/md";
import { useParams, useNavigate } from "react-router";
import { useContext } from 'react';
import { authContext } from '../App';
import axios from 'axios';

const Dashboard = () => {
  const [isActive, setIsActive] = useState("Profile")
  const {token, isAdmin, userData, loadInfo, setToken} = useContext(authContext)
  const navigate = useNavigate()
  const [message, setMessage]= useState(null)
  
  useEffect(() => {
    loadInfo()
  }, [])

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [message])


  useEffect(() => {
    if(token == null){
      navigate("/")
    }
  },[token])

  const setActive = (e) => {
    setIsActive(e.currentTarget.title)
  }

  const logout = () => {
    setToken(null)
  }

const handleSubmit = async (e) => {
  e.preventDefault();

  try{
    await axios({
      method: "post",
      url: import.meta.env.VITE_BACKEND_URL + "/hospital/add",
      headers: {
        token: token
      },
      data: {
        doctor: e.target.doctor.value,
        title: e.target.title.value,
        place: e.target.place.value,
        date: e.target.date.value,
        time: e.target.time.value,
      }
  })
  }catch(err){
    console.log(err);
  }
};


  const Labels = [
    {id: 1, name: "Profile", icon: ImProfile},
    {id: 2, name: "Appointments", icon: MdPlace},
    isAdmin && {id: 3, name: "Admin Panel", icon: MdAdminPanelSettings},
  ].filter(Boolean);
  return (
    <>
      <Header/>
      <div className='flex justify-around h-screen items-center mx-4 gap-5'>
        <div className='h-[75%] w-full pb-20 md:pb-0'>
          {isActive === "Profile" && (
            <div className='bg-white h-full w-full rounded-xl md:rounded-l-xl md:rounded-r-none p-6 font-bold text-3xl flex flex-col justify-center items-center'>
              <div className='max-w-3xl w-full flex flex-col items-center gap-10'>
                <div className='flex flex-col items-center gap-4'>
                  <div className='bg-blue-500 h-28 w-28 sm:h-32 sm:w-32 rounded-full flex items-center justify-center text-5xl text-white shadow-[0_8px_25px_rgba(0,0,0,0.18)] '>
                    {userData && userData.user.firstname[0].toUpperCase()}
                  </div>
                  <div className='text-center'>
                    <p className='text-4xl sm:text-5xl font-bold'>
                      {userData && userData.user.firstname} {userData && userData.user.lastname}
                    </p>
                  </div>
                </div>
                <div className='w-full bg-gray-100 rounded-xl p-6 shadow-inner text-2xl sm:text-3xl'>
                  <div className='flex flex-col gap-4'>
                    <div className='flex justify-between md:flex-row flex-col'>
                      <span className='text-gray-600'>Username:</span>
                      <span className='font-semibold'>{userData && userData.user.username}</span>
                    </div>
                    <div className='flex justify-between md:flex-row flex-col'>
                      <span className='text-gray-600'>Phone:</span>
                      <span className='font-semibold'>{userData && userData.user.phone}</span>
                    </div>
                    <div className='flex justify-between md:flex-row flex-col'>
                      <span className='text-gray-600'>Email:</span>
                      <span className='font-semibold'>{userData && userData.user.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {isActive === "Appointments" && (
            <div className='bg-white h-[80vh] md:h-full w-full rounded-xl p-4 text-3xl overflow-y-scroll'>
              {userData && userData.reserved.map((app, index) => (
                <Appointment
                  doctor={app.doctor}
                  title={app.title}
                  place={app.place}
                  date={app.date}
                  time={app.time}
                  id={app.id}
                  key={index}
                />
              ))}
            </div>
          )}
          {isActive === "Admin Panel" && (
            <div className='bg-white md:h-full w-full rounded-xl p-4 text-3xl overflow-y-scroll flex items-center justify-center flex-col'>
              <h1 className='mb-10 font-bold text-4xl'>Add New Appointment</h1>
              {message  && <div className={`fixed bottom-25 md:bottom-5 md:right-5 text-white px-6 py-3 rounded-lg shadow-lg text-center text-xl md:text-3xl ${message.status === "success" ? "bg-green-600" : "bg-red-600"}`}>{message.message}</div>}
              <form onSubmit={handleSubmit} className='flex flex-col gap-4 w-full' >
                <input type="text" placeholder='Title' name='title' className='px-5 py-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg'/>
                <input type="text" placeholder='Doctor' name='doctor' className='px-5 py-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg'/>
                <input type="text" placeholder='Place' name='place' className='px-5 py-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg'/>
                <div>
                  <p className='text-xl mb-1'>Date</p>
                  <input type="date" placeholder='Date' name='date' className='w-full px-5 py-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg'/>
                </div>
                <div>
                  <p className='text-xl mb-1'>Time</p>
                  <input type="time" placeholder='Time' name='time' className='w-full px-5 py-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg'/>
                </div>
                <button type='submit' className='bg-blue-600 py-4 rounded-xl text-white cursor-pointer font-medium hover:bg-blue-700 transition text-lg sm:text-xl'>Add new Appointment</button>
              </form>
            </div>
          )}
        </div>
        <div className='hidden md:flex text-3xl text-black bg-white rounded-r-xl shadow-[0_8px_25px_rgba(0,0,0,0.18)] flex-col md:h-[75%] w-[20%]'>
          {Labels.map((label) =>
            <div
              onClick={setActive}
              title={label.name}
              key={label.id}
              className={`flex items-center gap-1 p-4 cursor-pointer ${label.id === 1 && "rounded-tr-xl"} ${isActive === label.name && "bg-black text-white font-bold"}`}
            >
              <label.icon /> {label.name}
            </div>
          )}
          <div
              onClick={logout}
              className={`flex items-center gap-1 p-4 cursor-pointer text-[#B71C1C]`}
            >
              <IoLogOutOutline /> LogOut
            </div>
        </div>
        <div className='md:hidden fixed bottom-0 left-0 right-0 bg-white h-16 shadow-[0_8px_25px_rgba(0,0,0,0.18)] flex justify-around items-center'>
          {Labels.map((label) => (
            <div
              key={label.id}
              title={label.name}
              onClick={setActive}
              className={`flex flex-col items-center text-sm cursor-pointer ${isActive === label.name ? "text-blue-600 font-bold" : "text-black"}`}
            >
              <label.icon size={22} />
              <span>{label.name}</span>
            </div>
          ))}
          <div onClick={logout} className={"flex flex-col items-center text-sm cursor-pointer text-[#B71C1C]"}>
              <IoLogOutOutline size={22} />
              <span>LogOut</span>
            </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard
