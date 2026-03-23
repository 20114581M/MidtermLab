
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home' 
import About from './pages/About'
import Contact from './pages/Contact'
import EventFeedback from './pages/EventFeedback' 
import Services from './pages/Services' 
import BookRequest from './pages/BookRequest'
import DesktopHeader from './pages/DesktopHeader'

function App() {


  return (
    <>
      <BrowserRouter>
        <DesktopHeader/>
          <div className='BodyContent'>
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/pages/About' element={<About/>}/>
              <Route path='/pages/Services' element={<Services/>}/>
              <Route path='/pages/Contact' element={<Contact/>}/>
              <Route path='/pages/BookRequest' element={<BookRequest/>}/>
              <Route path='/pages/EventFeedback' element={<EventFeedback/>}/>
            </Routes>
          </div>
      </BrowserRouter>
    </>
  )
}

export default App
