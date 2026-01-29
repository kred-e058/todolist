import { Button } from '@mui/material'
import React from 'react'
import styled from '@emotion/styled';
import InputAdornment from "@mui/material/InputAdornment";
import { Checkbox, Container, Input, touchRippleClasses } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
const ButtonStyled = styled(Button)`
    margin-top: 10px;
    justify-content: start;
    border: 1px solid black;
    text-decoration: none;
    position: relative;
    text-transform: none;

    &.done{
      text-decoration: line-through;
      color:red;
    }
      
    .delete-icon{
      position: absolute;
      top: 50%;
      right: 13px;
      transform: translateY(-50%);

      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
      
    }

    &:hover{
      .delete-icon{
        opacity: 1;
        pointer-events: auto;
      }
    }
    
`;

const DeleteIconStyled = styled(DeleteIcon)`
    padding: 6px;
    &:hover {
      background-color: rgba(255, 0, 0, 0.1);
    }
    border-radius: 10px;
    svg {
      color: #d32f2f;
    }
`;
export default function Todo({todo, todoToggle, todoDelete}) {
 
  return (
    <ButtonStyled
      fullWidth
      startIcon={
        <Checkbox  onClick={() => {todoToggle(todo.id)}}
          checked={todo.isCompleted}
        />
      }
      endIcon={
        <DeleteIconStyled
          className='delete-icon'
          onClick={() => {todoDelete(todo.id)}}
        />
      }
      className={todo.isCompleted? 'done' : ''}
    >{todo.name}</ButtonStyled>
  )
}

