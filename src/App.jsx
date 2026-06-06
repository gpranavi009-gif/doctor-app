import { useState } from "react"
// import { useState } from "react"
import Doctorcard from "./components/Doctorcard"
import Navbar from "./components/Navbar"
import Section from "./components/Section"
import './components/styles.css'
import Addnewdoctor from "./components/Addnewdoctor"

// import { useEffect } from "react"

function App(){
  
  return (
   <div>
    {/* {count}
    <button onClick={inccount}>click to increase</button> */}
    <Navbar/>
    <Section/>
    <div className='doctorparent'>
    <Doctorcard name='Sivaram'  specialization='Bones' gender='male'/>
    <Doctorcard name='Teja'  specialization='Muscles' gender='male'/>
    <Doctorcard name='Vasavi'  specialization='phsycho' gender='female'/>
    <Doctorcard name='Madhu'  specialization='Orthocare' gender='male'/>
    <Doctorcard name='Aditya'  specialization='Skin specialist' gender='male'/>
    <Doctorcard name='John'  specialization='Lungs' gender='male'/>
    </div>
    {/* call here */}
      <Addnewdoctor/>
   </div>
  )
}
export default App;