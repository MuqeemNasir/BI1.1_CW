import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Movies from './components/Movies'
import MovieByTitle from './components/MovieByTitle'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Movies />
      <MovieByTitle title="Gully Boy"/>
    </>
  )
}

export default App
