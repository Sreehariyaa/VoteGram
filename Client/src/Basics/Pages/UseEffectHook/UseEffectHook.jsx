import React, { useEffect } from 'react'

const UseEffectHook = () => {
  useEffect(()=>{
    // alert("welcome")
    prompt("enter ur nmae")
  },[])
  return (
    <div></div>
  )
}

export default UseEffectHook