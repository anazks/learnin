import React from 'react'
import SelectClass from '../../Component/Class/SelectClass'
import Navbar from '../../Component/NavBar/Navbar'
import Footer from '../../Component/Footer/Footer'
import ViewClasses from './ViewClasess'

export default function AddClass() {
  return (
    <div>
        <Navbar/>
        <SelectClass/>
        <ViewClasses/>
        <Footer/>
    </div>
  )
}
