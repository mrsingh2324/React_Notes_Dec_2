import React from 'react'
import Button from '../buttons/button'

const Sidebar = () => {
  return (
    <div>
      <h1>
        Sidebar
    </h1>
    <Button value="Home" style="height:100px; width:100px" />
    <Button value="About" />
    <Button value="Contact" />
    </div>
  )
}

export default Sidebar
