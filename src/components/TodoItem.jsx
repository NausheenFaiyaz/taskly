import { useState } from "react";

function TodoItem({ todo, onToggle, onEdit, onDelete, readOnly }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleSave() {
    const newText = editText.trim();

    if (!newText) {
      alert("Todo text cannot be empty");
      return;
    }

    if (/\d/.test(newText)) {
      alert("Todo text cannot contain numbers");
      return;
    }

    onEdit(todo.id, newText);
    setIsEditing(false);
  }
  function handleDelete() {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      onDelete(todo.id);
    }
  }

  return (
    <li className={todo.completed ? "completed" : ""}>
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <span>{todo.text}</span>
      )}
      {!readOnly && (
        <div>
          <button className="done" onClick={() => onToggle(todo.id)}>
            {" "}
            Done{" "}
          </button>
          {isEditing ? (
            <button className="save" onClick={handleSave}>
              {" "}
              Save
            </button>
          ) : (
            <button
              className="edit"
              onClick={() => {
                setEditText(todo.text);
                setIsEditing(true);
              }}
            >
              {" "}
              Edit{" "}
            </button>
          )}
          <button className="delete" onClick={handleDelete}>
            Delete
          </button>
        </div>
      )}
    </li>
  );
}

export default TodoItem;