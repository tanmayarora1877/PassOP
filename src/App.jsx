import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Manager from './components/manager'
import Footer from './components/footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
 
    <div className='min-h-[85vh]'>
    <Manager/>
    </div>
    <Footer/>
    <div>

    </div>
    </>
  )
}

export default App
