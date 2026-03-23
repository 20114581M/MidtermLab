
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
              <Route path='/MidtermLab/' element={<Home/>}/>
              <Route path='/MidtermLab/pages/About' element={<About/>}/>
              <Route path='/MidtermLab/pages/Services' element={<Services/>}/>
              <Route path='/MidtermLab/pages/BookRequest' element={<BookRequest/>}/>
              <Route path='/MidtermLab/pages/EventFeedback' element={<EventFeedback/>}/>
              <Route path='/MidtermLab/pages/Contact' element={<Contact/>}/>
              
            </Routes>
          </div>
      </BrowserRouter>
    </>
  )
}

export default App
