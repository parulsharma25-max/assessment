function Home() {

  const totalTasks = 5;

  const today = new Date().toLocaleDateString();

  return (
    <div>
      <h1>Home Page</h1>

      <h2>Welcome to Task Manager</h2>

      <p>Current Date: {today}</p>

      <p>Total Number of Tasks: {totalTasks}</p>
    </div>
  );
}

export default Home;