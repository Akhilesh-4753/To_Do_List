import React, { useState } from 'react'
import { IoCloseSharp } from "react-icons/io5";

const ToDoList = () => {
    const [todo, setTodo] = useState('');
    const [todoList, setTodoList] = useState([]);

    // Add function
    const handleAdd = () => {
        if (todo.trim() === '') {
            alert("Please enter a task!");
            return;
        }

        setTodoList(prev => [
            ...prev,
            { id: Date.now(), text: todo, status: false }
        ]);

        setTodo('');
    };
    const handleCheck = (id) => {
        setTodoList(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, status: !item.status }
                    : item
            )
        );
    };
    // Delete function
    const handleDelete = (id) => {

        const item = todoList.find(t => t.id === id);

        if (!item.status) {
            alert("Please check the checkbox first!");
            return;
        }
        setTodoList(prev => prev.filter(item => item.id !== id));
    };

    return (
        <div className='container'>
            <h1>To Do List</h1>

            <input
                type="text"
                placeholder='Type here.....'
                className='input-type'
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />

            <button className='add-button' onClick={handleAdd}>
                Add
            </button>

            {todoList.map((item) => {
                return (
                    <div className='todoList' key={item.id}>
                        <input type="checkbox" className='me-2 chkbox' value={item.status} onChange={() => handleCheck(item.id)} />

                        <input
                            type="text"
                            className='input-res'
                            value={item.text}
                            readOnly
                        />

                        <IoCloseSharp
                            className='delete-icon'
                            onClick={() => handleDelete(item.id)}
                        />
                    </div>
                )
            })}
        </div>
    )
}

export default ToDoList