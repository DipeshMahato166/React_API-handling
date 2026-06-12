import React from 'react'
import { useContext } from 'react'
import { AuthContext } from './AuthContext'

const Counter = () => {
    const counterState=useContext(AuthContext)

    
    
  return (
    <div>
        
        <button className='border bg-amber-400 rounded w-50' onClick={()=>counterState.setCount(counterState.count+1)}> Increment</button>
        <button className='border bg-amber-400 rounded w-50' onClick={()=>counterState.setCount(counterState.count-1)}> Decrement</button>
    </div>
  )
}

export default Counter