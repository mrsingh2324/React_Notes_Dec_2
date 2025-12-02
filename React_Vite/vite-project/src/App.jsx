
import './App.css'
import Child from './components/Child';
import { useState } from 'react';



function App() {
  const [value, setValue] = useState(1);
  console.log("Rendered App")

  const updateValue = (e) => {
    console.log(e)
    e.preventDefault();
    setValue(value+1);
  }
  return (
    <>
      <h1 className=''>
        Hello
      </h1> 
      <input type="file" />

      <button onClick={updateValue} className='bg-red-500 text-white px-4 py-2 rounded-md'> Increment {value} </button>
      {
        value % 2 === 0 && <Child />
      }
    </>
  )
}

export default App
