import { Routes, Route } from "react-router-dom"
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import HomePage from './Pages/InstituteAdmin/Home'
import AddClass from "./Pages/InstituteAdmin/AddClass";
import ViewClassDetails from "./Pages/InstituteAdmin/ViewClassDetails";

export default function App() {
  return (
    <>
     <Routes>
        <Route path="/" element={ <Home/> } />
          <Route path="/Login" element={ <Login/> } />
          <Route path="/Home" element={ <HomePage/> } />
          <Route path="/AddClass" element={ <AddClass/> } />
          <Route path="/ViewClassDetails" element={ <ViewClassDetails/> } />
          <Route path="*" element={ <h1>404 Not Found</h1> } />
        {/* <Route path="about" element={ <About/> } />
        <Route path="contact" element={ <Contact/> } /> */}
      </Routes>
    </>
  )
}
