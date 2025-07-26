import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import AboutUs from './pages/AboutUs'
import HomePage from './pages/HomePage'
import Academics from './pages/Academics'
import Services from './pages/Services'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import LoginPage from './pages/Login';

function AppContent() {
  const location = useLocation();
  const hideHeader = location.pathname === '/login';
  return (
    <div className="App">
      {!hideHeader && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
