function UserCard({ user, todoCount, onClick }) {
  return (
    <button className="user-card" onClick={onClick}>
      <h3>{user.username}</h3>
      <p>{todoCount} todos</p>
      <span>View Todos</span>
    </button>
  );
}
export default UserCard;
