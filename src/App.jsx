import Login from './pages/login'
import Projects from './pages/Projects'
import Tasks from './pages/tasks'
import Client from './pages/client'
import Dashboard from './pages/dashboard'
import Settings from './pages/settings'

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Register from './pages/register'
import Admindashboard from './pages/admin/admindashboard'
import Adminlayout from './pages/admin/adminlayout'
import Adminsettings from './pages/admin/adminsettings'
import Adminuserdetails from './pages/admin/adminuserdetail'
function App() {
  
  
  return (
    
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login />}/>
      <Route path='/projects' element={<Projects/>}/>
      <Route path='/tasks' element={<Tasks/>}/>
      <Route path='/client' element={<Client/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/settings' element={<Settings/>}/>
      <Route path='/' element={<Register/>} />
      <Route path='/admindashboard' element={<Admindashboard/>}/>
      <Route path='/adminlayout' element={<Adminlayout/>}/>
      <Route path='/adminsettings' element={<Adminsettings/>}/>
      <Route path='/adminuserdetail' element={<Adminuserdetails/>}/>     
      </Routes>
    </BrowserRouter>
  
    
    
    
  )
}

export default App