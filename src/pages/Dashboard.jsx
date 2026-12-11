import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import TodoItem from "../components/TodoItem";
import TodoForm from "../components/TodoForm";
import UserCard from "../components/UserCard";
import Button from "../components/Button";

function Dashboard() {
  const navigate = useNavigate();
  const [users] = useState(() => {
    return JSON.parse(localStorage.getItem("todoUsers")) || [];
  });

  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });

  const [task, setTask] = useState("");
  const [currentUserId] = useState(() =>
    localStorage.getItem("currentTodoUser"),
  );

  const currentUser = users.find((user) => user.id === currentUserId);

  const [adminView, setAdminView] = useState("personal");
  const [selectedPreviewUserId, setSelectedPreviewUserId] = useState(null);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login", { replace: true });
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleAddTodo(newTask) {
    const alreadyExists = todos.some(
      (todo) =>
        todo.userId === currentUserId &&
        todo.text.trim().toLowerCase() === newTask.trim().toLowerCase(),
    );

    if (alreadyExists) {
      alert("This todo already exists!");
      return;
    }

    const newTodo = {
      id: crypto.randomUUID(),
      userId: currentUserId,
      text: newTask,
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  function handleToggleTodo(todoId) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }
  function handleEditTodo(todoId, newText) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === todoId ? { ...todo, text: newText } : todo,
      ),
    );
  }

  function handleDeleteTodo(todoId) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== todoId));
  }

  function handleLogout() {
    localStorage.removeItem("currentTodoUser");
    navigate("/login");
  }

  const visibleTodos = todos.filter((todo) => todo.userId === currentUserId);

  const selectedUser = users.find((user) => user.id === selectedPreviewUserId);

  const isAdmin = currentUser?.role === "admin";
  const isAdminPreview = isAdmin && adminView === "admin";

  const previewTodos = todos.filter(
    (todo) => todo.userId === selectedPreviewUserId,
  );

  if (!currentUser) {
    return null;
  }

  return (
    <div className="todo-container">
      <header className="dashboard-header">
        <h1>Taskly</h1>

        <div className="user-info">
          <span className="current-user">Welcome, {currentUser.username}</span>

          <Button className="logout-btn" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      {isAdmin && (
        <div className="admin-view-toggle">
          <Button
            className={`personal-view-btn ${
              adminView === "personal" ? "active" : ""
            }`}
            onClick={() => {
              setAdminView("personal");
              setSelectedPreviewUserId(null);
            }}
          >
            My Todos
          </Button>

          <Button
            className={`admin-view-btn ${
              adminView === "admin" ? "active" : ""
            }`}
            onClick={() => {
              setAdminView("admin");
              setSelectedPreviewUserId(null);
            }}
          >
            Admin Preview
          </Button>
        </div>
      )}
      
      {!isAdminPreview && (
        <TodoForm task={task} setTask={setTask} onAdd={handleAddTodo} />
      )}
     
      {isAdminPreview && (
        <section className="admin-preview-section">
          {!selectedPreviewUserId ? (
            <>
              <h2>Users</h2>

              <div className="user-cards">
                {users.filter((user) => user.role === "user").length === 0 ? (
                  <p>No registered users yet.</p>
                ) : (
                  users
                    .filter((user) => user.role === "user")
                    .map((user) => (
                      <UserCard
                        key={user.id}
                        user={user}
                        todoCount={
                          todos.filter((todo) => todo.userId === user.id).length
                        }
                        onClick={() => setSelectedPreviewUserId(user.id)}
                      />
                    ))
                )}
              </div>
            </>
          ) : (
            <div className="selected-user-section">
              <Button
                className="back-btn"
                onClick={() => setSelectedPreviewUserId(null)}
              >
                ← Back to Users
              </Button>

              <h2>{selectedUser?.username}'s Todos</h2>

              <ul className="todoList">
                {previewTodos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} readOnly={true} />
                ))}

                {previewTodos.length === 0 && (
                  <p>This user has no todos yet.</p>
                )}
              </ul>
            </div>
          )}
        </section>
      )}

      {!isAdminPreview && (
        <ul className="todoList">
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onEdit={handleEditTodo}
              onDelete={handleDeleteTodo}
              readOnly={false}
            />
          ))}

          {visibleTodos.length === 0 && (
            <p>No todos yet. Add your first task!</p>
          )}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
