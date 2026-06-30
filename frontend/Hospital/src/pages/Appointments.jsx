import React, { useEffect, useState } from 'react'
import Header from '../component/Header';
import Appointment from '../component/Appointment';
import axios from 'axios';


const Appointments = () => {
    const [appointments, setAppointments] = useState([])

    useEffect(() => {
        const fetchAppointments = async () => {
            try{
                const response = await axios({
                    method: "get",
                    url: import.meta.env.VITE_BACKEND_URL + "/hospital/appointments",
                })
                const data = response.data
                if(data){
                    setAppointments(data)
                }
            }catch(err){
                console.log(err);
            }
        }

        fetchAppointments()
    }, []);

  return (
    <>
        <Header/>
        <div className='flex items-center justify-center h-screen mx-10'>
            <div className='bg-white w-full h-[80%] rounded-xl overflow-y-scroll p-10'>
                {appointments && appointments.map((app) => (
                    !app.reserved && <Appointment doctor={app.doctor} title={app.title}  place={app.place} date={app.date} time={app.time} id={app.id} key={app.id}/>
                ))}
            </div>
        </div>
    </>
  )
}

export default Appointments