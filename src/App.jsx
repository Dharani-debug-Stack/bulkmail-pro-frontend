import { useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router'
import"./App.css"
import Home from './pages/Home'
import Mail from './pages/Mail'
import MailChatbot from './componends/Chatbot'
import AiMail from './pages/AiMail'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/mail" element={<Mail/>}></Route>
     
      <Route path='/chatbot' element={<AiMail/>}></Route>
  </Routes>
        </BrowserRouter>

        
   
    
    </>
  )
}

export default App
