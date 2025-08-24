import React from 'react'
import { useState } from 'react';

const TodoList = () => {

    const [todoos, setTodoos] = useState([]);
    const [inputValue, setInputValue] = useState("");

    const handleSubmit = e => {
        e.preventDefault();

        if(inputValue.trim()){
            setTodoos([...todoos, inputValue]);
            setInputValue("");
        };
    };

    const handlerChange = e => {
        setInputValue(e.target.value);
    }
  return (
    <div>
        <h1>Todo List: {todoos}</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" value={inputValue} onChange={handlerChange} placeholder='Add new Todo' />
            <button type="submit">Add new Todo</button>
        </form>

        <ul>
            {todoos.map((todo, index) =>(
                <li key={index}>{todo}</li>
            ))}
        </ul>
    </div>
  )
}

export default TodoList