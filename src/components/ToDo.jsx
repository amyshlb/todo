import todo from '../assets/todo.svg'
import ToDoItem from './ToDoItem'
import React, { useEffect, useRef, useState } from 'react';


const ToDo = () => {

    const [todoList, setTodoList] = useState(localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : []);

    const inputRef = useRef();

    const add = () => {
        const inputText = inputRef.current.value.trim();

        if (inputText === "") {
            return null;
        }

        const newToDo = {
            id: Date.now(),
            text: inputText,
            isComplete: false,
        }
        setTodoList((prev) => [...prev, newToDo]);
        inputRef.current.value = "";
    }
    const deleteToDo = (id) => {
        setTodoList((prvTodos) => {
            return prvTodos.filter((todo) => todo.id !== id)
        })
    }

    const toggle = (id) => {
        setTodoList((prevTodos) => {
            return prevTodos.map((todo) => {
                if (todo.id === id) {
                    return { ...todo, isComplete: !todo.isComplete }
                }
                return todo;
            })
        })
    }
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todoList));
    }, [todoList]);


    return (
        <div className="white-box">

            <div className="title">
                <img className='icon' src={todo} alt=" " />
                <h1>To-Do-List</h1>
            </div>

            <div className="input-container">
                <input ref={inputRef} type="text" placeholder="Add new task..." className="task-input" />
                <button onClick={add} className="add-btn" >Add</button>
            </div>

            <div>
                {todoList.map((item, index) => {
                    return <ToDoItem key={index} text={item.text} id={item.id}
                        isComplete={item.isComplete} deleteToDo={deleteToDo} toggle={toggle} />
                })}
            </div>
        </div>
    )
}

export default ToDo
