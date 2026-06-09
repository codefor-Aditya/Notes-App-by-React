// import React, { useState } from 'react'
// import './App.css'

// const App = () => {

// const submitHandler = (e) => {
//   const [title, setTitle] = useState('')
//   e.preventDefault()
//   console.log('');
  
// }


// const [details, setDetails] = useState('')

// const[task, setTask] = useState([])

// const submitHandler = (e) => {
//   e.preventDefault()
  
// const copyTask = [...task]

// copyTask.push({title,details})

// setTask(copyTask)
// console.log(task);


//   setTitle('')
//   setDetails('')
// }


//   return (
//     <div className='h-screen lg:flex  bg-black text-white p-10'>
//    <h1 className='text-3xl font-bold'>
//     Add Notes</h1>
//     <form  onSubmit = {(e) => {
//       submitHandler(e)
//     }}  className=' flex items-start gap-4    justify-between'>
//      <div className=' flex items-start w-1/2 gap-4 flex-col'>
       
//        {/* PEHLA INPUT FOR HEADING */}
//        <input
//        type="text"
//        className='px-5 py-2 w-full font-medium border-2 outline-none rounded ' 
//         placeholder='Enter notes Heading' 
//         value={title}
//         onChange={(e)=> {
//           setTitle(e.target.value);
            
//         }}
//        />

//        {/* DETAILED VALA INPUT */}
//       <textarea
//       type="text"
//       className='px-5 h-32  w-full py-2 border-2 outline-none rounded  '  
//       placeholder='Write Details'
//        value={details}
//         onChange={(e)=> {
//           setDetails(e.target.value);
            
//         }}
//       />

//      <button className='bg-white active:bg-black text-black  outline-none px-5 py-2  w-full rounded'>
//       Add Note
//       </button>
//      </div>
//     </form>
// <div className='lg:w-full lg:border-l p-10 '>
//   <h1 className='text-3xl font-bold'>Your Notes</h1>
//   <div className='flex flex-wrap gap-5'>
//     <div className='h-52 w-40 rounded-2xl bg-white'></div>
//     <div className='h-52 w-40 rounded-2xl bg-white'></div>
//     <div className='h-52 w-40 rounded-2xl bg-white'></div>
   
//   </div>
// </div>

//     </div>
//   )
// }

// export default App








import React, { useState } from 'react'
import './App.css'

import { X } from 'lucide-react';


const App = () => {

const [title, setTitle] = useState('')
const [details, setDetails] = useState('')

const [task, setTask] = useState([])

const submitHandler = (e) => {
  e.preventDefault()

  const copyTask = [...task]

  copyTask.push({ title, details })

  setTask(copyTask)
  console.log(task)

  setTitle('')
  setDetails('')
}

const deleteNote = (idx) => {
 const copyTask = [...task];


copyTask.splice(idx, 1)

setTask(copyTask)

  // console.log(copyTask[idx]);
  
}





  return (
    <div className='h-screen lg:flex bg-black text-white p-10'>
      <h1 className='text-3xl font-bold'>
        Add Notes
      </h1>

      <form
        onSubmit={(e) => {
          submitHandler(e)
        }}
        className='flex items-start gap-4 justify-between'
      >
        <div className='flex items-start w-1/2 gap-4 flex-col'>

          {/* PEHLA INPUT FOR HEADING */}
          <input
            type="text"
            className='px-5 py-2 w-full font-medium border-2 outline-none rounded'
            placeholder='Enter notes Heading'
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
            }}
          />

          {/* DETAILED VALA INPUT */}
          <textarea
            className='px-5 h-32 w-full py-2 border-2 outline-none rounded'
            placeholder='Write Details'
            value={details}
            onChange={(e) => {
              setDetails(e.target.value)
            }}
          />

          <button className='bg-white active:bg-black text-black outline-none px-5 py-2 w-full rounded'>
            Add Note
          </button>
        </div>
      </form>

      <div className='lg:w-full lg:border-l p-10'>
        <h1 className='text-3xl font-bold'>Recent Noteses</h1>

        <div className='flex flex-wrap gap-5 mt-6 h-[90%] overflow-auto'>
       
       {task.map(function(elem,idx){

        return <div key={idx} className='relative h-52 w-40 bg-cover rounded-2xl text-black py-6 px-4 bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH2jD4jHXqii8nhc6QYUx7CM23J4mLa4ssYw&s")] '>
          <h2 
          onClick = {() => {
            deleteNote(idx)
          }}
          className='cursor-pointer active:scale-95 absolute top-5 right-5 bg-red-500 p-1 rounded-full'>
            <X size={10} color="#1f1e1e" strokeWidth={2.5} />
            </h2>
          <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
          <p className='mt-4 leading-tight font-small text-gray-500'>{elem.details}</p>
        </div>

       })}
        </div>
      </div>
    </div>
  )
}

export default App