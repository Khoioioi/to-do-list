import { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([{id: 1, text: "Go to supermarket", done: false}, {id: 2, text: "Do my homework", done: true}, {id: 3, text: "Play game", done: false}, {id: 4, text: "Read novel", done: false}]);

  const [searchKey, setSearchKey] = useState("");
  const [filter, setFilter] = useState("all");

  const [showDialog, setShowDialog] = useState(false);
  const [selectedTodoId, setSelectedTodoId] = useState(null);

  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newTodoText, setNewTodoText] = useState("");
  const [error, setError] = useState("");

  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editText, setEditText] = useState("");
  const [editError, setEditError] = useState("");

  const handleCreateTodo = () => {
    if (newTodoText.trim() === "") {
      setError("Please enter todo name!");
      return;
    }
    setTodos([...todos, {id: Date.now(), text: newTodoText, done: false}]);
    setShowCreateDialog(false);
    setNewTodoText("");
    setError("");
  };

  const closeCreateDialog = () => {
    setShowCreateDialog(false);
    setNewTodoText("");
    setError("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo));
  };

  const openDeleteDialog = (id) => {
  setSelectedTodoId(id);
  setShowDialog(true);
  };
  
  const confirmDelete = () => {
  setTodos(todos.filter(todo => todo.id !== selectedTodoId));
  setShowDialog(false);
  setSelectedTodoId(null);
  };

  const cancelDelete = () => {
    setShowDialog(false);
    setSelectedTodoId(null);
  };

  const handleUpdateTodo = () => {
    if (editText.trim() === "") {
      setEditError("Please enter todo name!");
      return;
    }
    if (editText === editingTodo.text) {
      closeEditDialog();
      return;
    }
    setTodos(todos.map(todo => todo.id === editingTodo.id ? { ...todo, text: editText }: todo));
    closeEditDialog();
  };

  const closeEditDialog = () => {
    setShowEditDialog(false);
    setEditingTodo(null);
    setEditText("");
    setEditError("");
  };


  const filteredTodos = todos
    .filter(todo => {
      if (filter === "done") return todo.done;
      if (filter === "progress") return !todo.done;
      return true;
    })
    .filter(todo => todo.text.toLowerCase().includes(searchKey.toLowerCase()));

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">TODO</h1>
        <div className="top">
          <input placeholder="Input search key" value={searchKey} onChange={(e) => setSearchKey(e.target.value)}/>
          <button onClick={() => {
            setShowCreateDialog(true); 
            setNewTodoText(""); 
            setError("");
          }}>Create</button>
        </div>
        <div className="filters">
          <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
            All
          </button>
          <button className={filter === "done" ? "active" : ""} onClick={() => setFilter("done")}>
            Done
          </button>
          <button className={filter === "progress" ? "active" : ""} onClick={() => setFilter("progress")}>
            In-progress
          </button>
        </div>
        <div className="list">
          {filteredTodos.map(todo => (
            <div key={todo.id} className="todo">
              <span className={todo.done ? "done" : ""} onClick={() => toggleTodo(todo.id)}>
                {todo.text}
              </span>
              <div className="actions">
                <button className="delete" onClick={() => openDeleteDialog(todo.id)}>
                  <FaTrash />
                </button>
                <button className="edit" onClick={() => {
                  setEditingTodo(todo);
                  setEditText(todo.text);
                  setEditError("");
                  setShowEditDialog(true);
                }}><FaEdit /></button>
              </div>
            </div>
          ))}
        </div>
        {showDialog && (
          <div className="overlay">
            <div className="dialog">
              <h3>Delete this todo</h3>
              <p>
                Are you sure you want to delete this todo?<br/>This action cannot be undone.
              </p>
              <div className="dialog-actions">
                <button className="dialog-delete" onClick={confirmDelete}>
                  Delete
                </button>
                <button className="dialog-cancel" onClick={cancelDelete}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        {showCreateDialog && (
          <div className="overlay">
            <div className="dialog">
              <h3>Create new todo</h3>
              <input className={`dialog-input ${error ? "error" : ""}`} placeholder="Enter todo..." value={newTodoText} onChange={(e) => {
                  setNewTodoText(e.target.value);
                  setError("");
              }} autoFocus/>
              {error && <p className="error-text">{error}</p>}
              <div className="dialog-actions">
                <button className="dialog-create" onClick={handleCreateTodo}>
                  Create
                </button>
                <button className="dialog-cancel" onClick={closeCreateDialog}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
        {showEditDialog && (
          <div className="overlay">
            <div className="dialog">
              <h3>Update todo</h3>
              <input className={`dialog-input ${editError ? "error" : ""}`} value={editText} onChange={(e) => {
                setEditText(e.target.value);
                setEditError("");
              }} autoFocus/>
              {editError && <p className="error-text">{editError}</p>}
              <div className="dialog-actions">
                <button className="dialog-create" onClick={handleUpdateTodo}>
                  Save
                </button>
                <button className="dialog-cancel" onClick={closeEditDialog}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
