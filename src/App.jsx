import { useState } from 'react'
import './App.css'
import QuoteBox from './QuoteBox'
import "./index.css"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <QuoteBox/>
    </>
  )
}

export default App
