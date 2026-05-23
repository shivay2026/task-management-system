import { Routes, Route, Link } from "react-router-dom"
import Registration from "./components/auth/Registration"
import DashboardLayout from "./layouts/DashboardLayout"
import Dashboard from "./components/pages/Dashboard"
import Login from "./components/auth/Login"

function App() {
 

  return (
    <>
    
      <Routes>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element = {<Dashboard />}></Route>
        </Route>
        <Route path="/" element={<Login/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/register" element={<Registration/>}></Route>
      </Routes>
    </>
  )
}

export default App
