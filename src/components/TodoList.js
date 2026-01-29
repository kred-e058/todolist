import React from 'react'
import { Button } from '@mui/material'
import Todo from './Todo'
export default function Todolist({ todoList, todoToggle, todoDelete}) {
  return (
    <>
        {todoList.map((todo) => (
        <Todo 
          key={todo.id} 
          todo={todo}
          todoToggle={todoToggle}
          todoDelete={todoDelete}
        />
        ))
      }
    
    </>
  )
}
