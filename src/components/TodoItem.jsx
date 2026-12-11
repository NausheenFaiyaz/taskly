import { useState } from "react";
import Button from "./Button";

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
          <Button className="done" onClick={() => onToggle(todo.id)}>
            {" "}
            Done{" "}
          </Button>
          {isEditing ? (
            <Button className="save" onClick={handleSave}>
              {" "}
              Save
            </Button>
          ) : (
            <Button
              className="edit"
              onClick={() => {
                setEditText(todo.text);
                setIsEditing(true);
              }}
            >
              {" "}
              Edit{" "}
            </Button>
          )}
          <Button className="delete" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      )}
    </li>
  );
}

export default TodoItem;
