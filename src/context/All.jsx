import React from 'react'
import Counter from './Counter'
import { useContext } from 'react'
import { AuthContext } from './AuthContext'

const All = () => {
    const counterState=useContext(AuthContext)
    console.log(counterState)
  return (
    <div>
        <h1>The counter is {counterState.count}</h1>
        <Counter/>
        <Counter/>
        <Counter/>
        <Counter/>
    </div>
  )
}

export default All