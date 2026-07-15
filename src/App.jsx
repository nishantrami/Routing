import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './component/Header'
import Home from './page/Home'
import Shop from './page/Shop'
import About from './page/About'
import Blog from './page/Blog'
import Contact from './page/Contact'
import Footer from './component/Footer'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
