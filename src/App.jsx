import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Home from './pages/home'
import About from './pages/about'
import NotFound from './pages/not-found'
import { LoadingProvider } from './providers/LoadingProvider'
import { useLoading } from './hooks/useLoading'
import { LoadingOverlay } from './components/LoadingOverlay'

function AppContent() {
  const { isLoading } = useLoading()
  return (
    <>
      {isLoading && <LoadingOverlay />}
      <div>
        <h1 className='text-3xl font-bold underline'>Hello world! in App</h1>

        <nav>
          <Link to='/'>Trang chủ</Link> | <Link to='/about'>Giới thiệu</Link>
        </nav>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />

          {/* Catch-all route */}
          <Route path='*' element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}

function App() {
  return (
    <LoadingProvider>
      <AppContent />
    </LoadingProvider>
  )
}

export default App
