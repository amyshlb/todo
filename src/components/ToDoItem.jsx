import React from 'react'
import tick from '../assets/tick.svg'
import notick from '../assets/notick.svg'
import delete_icon from '../assets/delete_icon.svg'

const ToDoItem = ({ text, id, isComplete, deleteToDo, toggle }) => {
    return (
        <div onClick={() => { toggle(id) }} className="todo-item">
            <div className="icon_container">
                <img src={isComplete ? tick : notick} alt=" " className="icon" />
                <p className={`todo-text ${isComplete ? 'completed' : ''}`}>{text}</p>

            </div>

            <img onClick={() => { deleteToDo(id) }} src={delete_icon} alt="" className="delete-icon" />
        </div>
    )
}

export default ToDoItem
