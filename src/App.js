import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const styles = {
  appContainer: {
    fontFamily: "'Poppins', sans-serif",
    
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "60px 20px",
  },
  todoCard: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: "24px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
    width: "100%",
    maxWidth: "550px",
    padding: "40px",
    backdropFilter: "blur(10px)", // Hafif cam efekti
  },
  header: {
    textAlign: "center",
    color: "#4a3f81",
    marginBottom: "35px",
    fontSize: "2.8rem",
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: "2px",
    textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
  },
};

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now() }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };

  return (
    <div style={styles.appContainer}>
      <div style={styles.todoCard}>
        <h1 style={styles.header}>Smart Todo</h1>
        <TaskForm addTask={addTask} />
        <TaskList tasks={tasks} deleteTask={deleteTask} updateTask={updateTask} />
      </div>
    </div>
  );
}

export default App;