import React, { useEffect, useState } from 'react'
import Header from '../component/Header';
import Appointment from '../component/Appointment';


const Appointments = () => {
    const [data, setData] = useState([])

    const fetchAppointments = () => {
        fetch("http://127.0.0.1:5000/appointments").then((response) => response.json()).then((json) => setData(json.appointments))
    }

    useEffect(() => {
        fetchAppointments()
    }, []);

  return (
    <>
        <Header/>
        <div className='flex items-center justify-center h-screen mx-10'>
            <div className='bg-white w-full h-[80%] rounded-xl overflow-y-scroll p-10'>
                {data.map((app) => (
                    <Appointment doctor={app.doctor} title={app.title}  place={app.place} date={app.date} time={app.time} id={app.id} status={app.status} onUpdate={fetchAppointments} key={Math.random()}/>
                ))}
            </div>
        </div>
    </>
  )
}

export default Appointments