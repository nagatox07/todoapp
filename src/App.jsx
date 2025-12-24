import { useState } from 'react'

import './App.css'

function App() {
  const[tasks,SetTasks]=useState(['dying','trying'])
  const[taskName,SetTaskName]=useState("")

  function handleInputChange(event){
    SetTaskName(event.target.value)
  }
  function AddTask(){
    if(taskName.trim()!==''){
      SetTasks(t=>[...t,taskName])
      SetTaskName('')
    }
    else{
      alert("write something dumbo!!!")
    }


  }
  function RemoveTask(index){
    const Updatetask=tasks.filter((element,i)=>i!==index)
    SetTasks(Updatetask)

  }

  

  return (
    <>
    <div className='mainContainer'>
      <h1>To Do List</h1>
      <div className='TaskContainer'>
        <input type="text" value={taskName} placeholder='Enter the Task' onChange={handleInputChange} />
        <button onClick={AddTask}>Add</button>

      </div>
      <ol >
        {tasks.map((task,index)=>
        <li key={index} className='taskList'>
          <div>{task}</div>
          <button onClick={()=> RemoveTask(index)}>Remove</button>
        </li>
        )}
      </ol>
    </div>
  
    </>
  )
}

export default App
