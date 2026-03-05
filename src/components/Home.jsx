import resume from "../assets/Sunil_Kumar_Sahu_CV.pdf";

import { BsFillTelephoneOutboundFill } from "react-icons/bs"
import { FaFacebook, FaInstagram, FaTelegramPlane, FaWhatsapp } from "react-icons/fa"
import { GiBrightExplosion, GiCelebrationFire } from "react-icons/gi"

const Home=()=>{
    return(
        <section id="home" className="home">
            <div className="i1"><GiBrightExplosion size={300} color="neviblue" /></div>
            <div className="i2"><GiBrightExplosion size={300} color="neviblue" /></div>
            
            <div className="mainhome">
<div className="navbar">
    <h1 className="a1">WEALCOM MY PORTFOLIO</h1>
    
    
</div>   
<a className="A" href={resume} download>
        Download My CV
      </a>

      <button className="B">Hire Me</button>        
            
<div className="icons">
                <FaWhatsapp size={30} color="lightgreen" />
                <br />
                <FaFacebook size={30} color="blue"/>
                <br />
                <FaInstagram size={30} color="pink" />
                <br />
                <FaTelegramPlane size={30} color="blue"/>
                <br />
                <BsFillTelephoneOutboundFill size={30} color="white" />
            </div>
       <img src="/sunil.png"  width="300" className="imgsunil"/>
            <div className="backimg"></div>
            <div className="backimg2"></div>
            <div className="backimg3"></div>
            <div className="backimg4"></div>

            <div className="para">
                <h1 className="a2">HELLO </h1>
                <h1 className="a3"> I'M SUNIL</h1>
                <br />
                <h2 className="a4">I AM A FULLSTACK DEVELOPER</h2>
                <br />
                <p className="a5">Java & Full-Stack Developer
            I develop backend applications using Core Java,
             Advanced Java, Spring Boot, and SQL.</p>
             <br />
             <p>I also build responsive and interactive user 
                interfaces using React.js, JavaScript, HTML,
                 and CSS.</p>

            </div>

            </div>
            
        </section>
    )
}
export default Home 