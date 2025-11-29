import React, { useState } from 'react'

const App = () => {

  let [counter , setCounter ] = useState(0)

  function addCount(){
    setCounter(counter + 1)
  }

  function removeCount(){
    if(counter<1){
      alert("Please No Decrease in Vale Go Move On Increase")
    }else{
      setCounter(counter - 1)
    }
  }

  function resetCount(){
    let counter = 0
    setCounter(counter)
  }

  return (
    <div className='h-screen w-full bg-gray-800 text-white font-semibold flex m-auto items-center justify-center' >
      <div className='bg-sky-500 w-[25%] flex flex-col justify-center items-center h-auto p-5 rounded-2xl'>
          <h1 className='text-3xl text-gray-950 font-bold py-2'>Counter App</h1>
          <h1 className='py-4'>Counter : {counter} </h1>
          <div className='flex gap-4 py-2'>
            <button 
            onClick={addCount}
            className='bg-green-700 px-2 py-1 rounded active:scale-95 '>Increase</button>
            <button 
            onClick={removeCount}
            className='bg-green-700 px-2  active:scale-95 py-1 rounded '>Decrease</button>
          </div>

          <button 
          onClick={resetCount}
          className='bg-gray-700 px-2 mt-2 active:scale-95 py-1 rounded '>Reset Counter</button>
      </div>
    </div>
  )
}

export default App
