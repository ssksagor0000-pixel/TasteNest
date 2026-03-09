import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Shop from './Components/Shop/Shop'
import Blog from './Components/Blog/Blog'
import Contact from './Components/Contact/Contact'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Footer from './Components/Footer/Footer'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer/>
    </BrowserRouter>
  )
}

export default App