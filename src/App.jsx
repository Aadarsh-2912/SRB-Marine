import { useState } from 'react'
import './App.css'
import HeroLineComponent from './components/HeroLine'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HeroLineComponent />
    </>
  )
}

export default App
