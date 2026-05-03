// this is the main component of the app where we will write all the logic for adding and deleting notes and also for rendering the notes on the screen. We will use useState hook to manage the state of the notes and also to manage the state of the input fields.

import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [task, setTask] = useState([]);
  
  const submitHandler = (e) => {
    // console.log(`Title: ${title}, \nDetail: ${detail}`);
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({title, detail});
    setTask(copyTask);    
         

    setTitle('');
    setDetail('');
  }

  // this is for delete the note from the list of notes
  const deleteNote = (index) => {
    const copyTask = [...task];
    copyTask.splice(index, 1);
    setTask(copyTask);
  }
  

   return (
    <div className='min-h-screen bg-black text-white p-5 md:p-20 flex flex-col items-center'>
    
    {/* Main Wrapper: Side-by-side on desktop, stacked on mobile */}
    <div className='w-full max-w-6xl flex flex-col md:flex-row gap-10 items-center md:items-start'>
      
      {/* 1. Image Section */}
      <div className='w-full md:w-1/3 flex justify-center'>
        <img 
          className='w-40 md:w-60 transition-all' 
          src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" 
          alt="Writer" 
        />
      </div>

      {/* 2. Form Section */}
      <div className='w-full md:w-2/3'>
        <form onSubmit={submitHandler} className='flex flex-col gap-5 bg-gray-900/30 p-6 rounded-3xl border border-white/10'>
          <h1 className='text-3xl font-serif text-center'>Add Your Notes</h1>
          <input 
            type="text" 
            placeholder="Enter notes Heading" 
            className='px-5 py-3 border-2 outline-none rounded-xl bg-transparent focus:border-blue-400 transition-all duration-300 hover:border-blue-400 focus:ring-4 focus:ring-blue-500/30 focus:scale-[1.02]'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea 
            placeholder="Enter Details" 
            className='px-5 py-3 border-2 outline-none rounded-xl bg-transparent focus:border-red-600 transition-all duration-300 hover:border-red-600 focus:ring-4 focus:ring-red-500/30 focus:scale-[1.02]'
            rows="4"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
          ></textarea>
          <button className='py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all active:scale-95 '>
            Add notes
          </button>
        </form>
      </div>
    </div>

    {/* 3. Notes Display Section (Below the form/image) */}
    <div className='w-full max-w-6xl mt-16 '>
      <h1 className='text-3xl font-serif mb-8 text-center underline decoration-blue-500'>Recent Notes</h1>
      <div className='flex gap-6 flex-wrap justify-center'>
        {task.map((note, index) => (
          <div key={index} className='rounded-3xl relative group flex flex-col justify-between h-64 w-48 bg-cover p-5 bg-[url(https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png)]'>
            <div className='overflow-hidden'>
              <h2 className='text-lg text-gray-900 font-bold wrap-break-wordbreak-words flex justify-center leading-tight mb-1 mt-2'>{note.title}</h2>
              <p className='text-gray-700 text-sm wrap-break-word overflow-y-auto max-h-32'>{note.detail}</p>
            </div>
            <button 
              onClick={() => deleteNote(index)} 
              className='w-full py-1 text-xs bg-red-500 text-white rounded font-bold hover:bg-red-600'
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
  )
}

export default App
