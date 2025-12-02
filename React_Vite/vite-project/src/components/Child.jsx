import React from 'react'
import GrandChild from './GrandChild'

const Child = ({prop}) => {
    console.log("Child Rendered;");
  return (
    <div>
      <h1>Child</h1>
      <GrandChild/>
    </div>
  )
}

export default Child

