function TodoForm({ task, setTask, onAdd }) {
  function handleSubmit(e) {
    e.preventDefault();
    const newTask = task.trim();

    if (!newTask || /\d/.test(newTask)) {
      alert("Please enter a valid task (no number or empty input allowed).");
      setTask("");
      return;
    }
    onAdd(newTask);
    setTask("");
  }
  return (
    <form className="input-container" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a new task..."
      />

      <button type="submit" className="addBtn">
        Add
      </button>
    </form>
  );
}

export default TodoForm;