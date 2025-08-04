
import React from 'react'
import {BrowserRouter as Router , Routes, Route} from 'react-router-dom'
import Omelette from './Components/Omelette'

const App =()=>{

  return(
    <div>
       <Router>
        <Routes>
          <Route path="/" element={< Omelette/>} />

        </Routes>
       </Router>
    </div>
  )
}

export default App ;