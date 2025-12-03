import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Projects from '../pages/Projects'
import Testimonials from '../pages/Testimonials'
import Menu from '../pages/Menu'

const MainRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/projects' element={<Projects />} />
      <Route path='/testimonials' element={<Testimonials />} />
      <Route path='/menu' element={<Menu />} />
    </Routes>
  )
}

export default MainRoutes