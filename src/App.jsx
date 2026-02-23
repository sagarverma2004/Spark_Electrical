import { Route, Routes } from "react-router-dom";
import Header from "./Components/HEADER/Header";
import Home from "./Pages/Home";
import Footer from "./Components/FOOTER/Footer";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Project from "./Pages/Project";
import Careers from "./Pages/Careers";
import Testimonials from "./Pages/Testimonials";
import Blog from "./Pages/Blog";
import Contact from "./Pages/Contact";

function App() {
  return (
    <>
      <Header/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/projects" element={<Project/>}/>
        <Route path="/careers" element={<Careers/>}/>
        <Route path="/testimonials" element={<Testimonials/>}/>
        <Route path="/blogs" element={<Blog/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>

      <Footer/>

    </>
  )
}

export default App;
