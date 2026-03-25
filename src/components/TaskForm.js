import { useState } from "react";

const styles = {
  form: {
    display: "flex",
    flexDirection: "column", 
    gap: "15px",
    marginBottom: "30px",
  },
  input: {
    padding: "18px 25px",
    fontSize: "18px",
    border: "3px solid #e0e0e0",
    borderRadius: "15px",
    outline: "none",
    transition: "all 0.3s ease",
    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
  },
  addButton: {
    padding: "18px",
    fontSize: "20px",
    color: "#ffffff",
    backgroundColor: "#ff4757",
    border: "none",
    borderRadius: "15px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease",
    boxShadow: "0 6px 15px rgba(255, 71, 87, 0.4)",
  },
};

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    addTask({ title });
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Bugün ne yapacaksın? ✨"
        style={styles.input}
        onFocus={(e) => e.target.style.borderColor = "#764ba2"}
        onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
      />
      <button 
        type="submit" 
        style={styles.addButton}
        onMouseOver={(e) => {
            e.target.style.transform = "translateY(-3px) scale(1.02)";
            e.target.style.backgroundColor = "#ff6b81";
        }}
        onMouseOut={(e) => {
            e.target.style.transform = "translateY(0) scale(1)";
            e.target.style.backgroundColor = "#ff4757";
        }}
      >
        LİSTEYE EKLE +
      </button>
    </form>
  );
}

export default TaskForm;