import React from 'react'
import { useState } from 'react'

const App = () => {
  const [Count,setCount] = useState(0)
  
  return (
    <div>
      <h1>{count}</h1>
      <button onclick={()=>{ setCount(count+1)}}>increment</button>
       <button onclick={()=>{ setCount(count-1)}}>decrement</button>
        <button onclick={()=>{ setCount(0)}}>resert</button>
    </div>
  )
}

export default App