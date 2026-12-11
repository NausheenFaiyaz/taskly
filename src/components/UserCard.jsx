import Button from "./Button";

function UserCard({ user, todoCount, onClick }) {
  return (
    <Button className="user-card" onClick={onClick}>
      <h3>{user.username}</h3>
      <p>{todoCount} todos</p>
      <span>View Todos</span>
    </Button>
  );
}
export default UserCard;
