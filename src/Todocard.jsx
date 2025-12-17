function Todocard({ userId, title, completed }) {
  return (
    <div className="todo-card">
      <p><strong>User ID:</strong> {userId}</p>
      <p><strong>Title:</strong> {title}</p>
      <p>
        <strong>Status:</strong>{" "}
        {completed ? "Completed" : "Not Completed"}
      </p>
    </div>
  );
}

export default Todocard;
