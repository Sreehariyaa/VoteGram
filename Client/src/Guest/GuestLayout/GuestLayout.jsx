import React from 'react'
import style from './GuestLayout.module.css'
import GuestRoutes from '../../Routers/GuestRoutes'
import Navbar from '../Components/Navbar/Navbar'

const GuestLayout = () => {
  return (
    <div className={style.box}>
    <div></div>
    <div>< Navbar /></div>
   <div className={style.guestroute}><GuestRoutes /></div> 
    </div>
  )
}

export default GuestLayout