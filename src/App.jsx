import React from 'react'
import { useState } from 'react'
import {X} from 'lucide-react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) =>{
    e.preventDefault()

    // console.log(title,details);
    const copyTask = [...task];
    copyTask.push({title,details})
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)

  }

  
  return (
    <div className='h-screen lg:flex bg-black text-white '>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
        <h1 className='text-3xl font-bold '>Add Notes</h1>

        {/* PEHLA INPUT FOR HEADING */}
          <input 
            type="text" 
            placeholder='Enter Task Heading' 
            className=' w-full px-5 py-2 font-medium border-2 outline-none rounded' 
            value={title}
            onChange={(e)=>{
              setTitle(e.target.value);
            }}

          />

          {/* DETAILED VALA INPUT */}
          <textarea
            type='text' 
            placeholder='Enter Details' 
            className='w-full px-5 h-32 py-2 font-medium border-2 outline-none rounded' 
            value={details}
            onChange={(e)=>{
              setDetails(e.target.value)
            }}
          />
          <button className='w-full active:scale-95 font-medium bg-white text-black px-5 py-2 outline-none rounded '>Add Notes</button>
     
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-[90%]'>
        {task.map(function(elem,idx){

          return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url("https://tse3.mm.bing.net/th/id/OIP.Kyn26GljBzAlRvB2b4PGvAHaHa?pid=Api&P=0&h=180")]'>
            {/* <h2 className='absolute top-5 right-5 bg-red-500 rounded-full text-xs'>
              <X size={16} strokeWidth={2.75}/>
            </h2> */}
            <div>
              <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
              <p className='mt-3 leading-tight text-sm font-semibold text-gary-400'>{elem.details}</p>
            </div>
            <button onClick={()=>{
              deleteNote(idx)
            }} className='w-full cursor-pointer active:scale-95 bg-red-500 text-white text-xs py-1 rounded font-bold'>Delete</button>
            
          </div>
          })}

      </div>
      </div>
    </div>
  )
}

export default App