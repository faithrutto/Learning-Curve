
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import Frontend from './pages/Frontend'
import Backend from './pages/Backend'
import Resources from './pages/Resources'


function App() {


  return (
    <>

      <div className="min-h-screen transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Nav />
          <main className="mt-6 bg-pink-500 p-6 rounded-lg shadow-sm">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/frontend" element={<Frontend />} />
              <Route path="/backend" element={<Backend />} />
              <Route path="/resources" element={<Resources />} />
            </Routes>
          </main>
        </div>
      </div>




    </>
  )
}

export default App
