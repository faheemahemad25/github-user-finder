import Home from './components/Home'
import Profile from './components/Profile'
import './styles/global.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {


  return (
    <>
      <BrowserRouter basename="/github-user-finder/">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/profile/:id' element={<Profile />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}
export default App;
