import React, { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState('');
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (input.trim() !== '') {
      setTodos([...todos, input]);
      setInput('');
    }
  };
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditValue(todos[index]);
  };
  const handleSave = (index) => {
    const updatedTodos = todos.map((todo, idx) => 
      idx === index ? editValue : todo
    );
    setTodos(updatedTodos);
    setEditIndex(null);
    setEditValue('');
  };
  const handleDelete = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
    if (editIndex === index) {
      setEditIndex(null);
      setEditValue('');
    }
  };

  return (
    <div className='div'>
      <h2>My To-Do List</h2>
      <form onSubmit={handleAddTodo}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task"
        />
        <button type="submit">Add</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo, idx) => (
          <li key={idx} style={{ margin: '10px 0' }}>
            {editIndex === idx ? (
              <>
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
                <button className='btn1' onClick={() => handleSave(idx)}>Save</button>
                <button className='btn2' onClick={() => setEditIndex(null)}>Cancel</button>
              </>
            ) : (
              <>
                {todo}
                <button
                  style={{ marginLeft: '10px' }}
                  onClick={() => handleEdit(idx)}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(idx)}
                  style={{ marginLeft: '10px' }}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;