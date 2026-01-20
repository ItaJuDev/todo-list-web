'use client'
import { useEffect, useState } from "react";


interface Task {
  id: string;
  title: string;
  status: string;
  createdAt: string;
}

interface UpdateTask {
  id: string;
  title: string;
  status: string;
}

export default function Home() {


  const [tasks, setTasks] = useState<Task[]>([])


  useEffect(() =>  {
    getTasks()
  }, [])

  const getTasks = async () => {
    const task = await fetch('http://localhost:3333/task')
    const data = await task.json()
    console.log(data)
    setTasks(data)
  }

  const updateTasks = async () => {
    const task = await fetch('http://localhost:3333/task', {
      method: 'Post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: '1',
        title: 'Task 1',
        status: 'Done',
      } as UpdateTask),
    })
    const data = await task.json()
    console.log(data)
    setTasks(data)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     <title>Todo List</title>
     <div className="todo-table">
      <div className="todo-table-header">
        <h1 className="text-2xl font-bold">Todo List</h1>
        <div className="board">
          <div className="board-header">
            <h2>Todo</h2>
          </div>
          <div className="board-body">
            <div className="board-item outline">
              <ul>
                {tasks.map((task) => (
                  <li key={task.id}>
                    <div >
                      <h2>{task.title}</h2>
                      <p>{task.status}</p>
                    </div>
                    <button onClick={() => updateTasks()}>Update</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
     </div>
    </div>
  );
}
