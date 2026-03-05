import About from "./About"
import Contact from "./Contact"
import Home from "./Home"
import Navbar from "./Navbar"
import Project from "./Project"

const MainHome=()=>{
    return(
        <div>
            <Navbar/>
            <Home/>
           <About/>
           <Project/>
           <Contact/>
        </div>
    )
}
export default MainHome