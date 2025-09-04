import { BrowserRouter, Routes,Route } from "react-router"
import Navbar from "./components/Navbar"

function App() {

  return (
    <>
      <Navbar/>
      <BrowserRouter basename="/">
           <Routes>
            <Route path="/" element={<div>Feed page</div>} />
            <Route path="/login" element={<div>Login page</div>} />
           </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
