import { useState } from "react";

const styles = {
  taskItem: {
    background: "#fff",
    borderRadius: "18px",
    padding: "20px",
    marginBottom: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderLeft: "8px solid #764ba2", // Yan tarafa renkli şerit
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
  },
  taskText: {
    color: "#2f3542",
    fontSize: "19px",
    fontWeight: "500",
    margin: 0,
  },
  editButton: {
    padding: "10px 18px",
    backgroundColor: "#ffa502",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    marginRight: "8px",
  },
  deleteButton: {
    padding: "10px 18px",
    backgroundColor: "#2f3542",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  }
};

function TaskItem({ task, deleteTask, updateTask }) {
  const [edit, setEdit] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  return (
    <div style={styles.taskItem}
         onMouseOver={(e) => e.currentTarget.style.transform = "translateX(10px)"}
         onMouseOut={(e) => e.currentTarget.style.transform = "translateX(0)"}>
      {edit ? (
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{padding: "10px", borderRadius: "8px", border: "1px solid #ccc", flexGrow: 1, marginRight: "10px"}}
        />
      ) : (
        <p style={styles.taskText}>📍 {task.title}</p>
      )}

      <div>
        {edit ? (
          <button onClick={() => { updateTask({ ...task, title: newTitle }); setEdit(false); }} 
                  style={{...styles.editButton, backgroundColor: "#2ecc71"}}>Kaydet</button>
        ) : (
          <button onClick={() => setEdit(true)} style={styles.editButton}>Düzenle</button>
        )}
        <button onClick={() => deleteTask(task.id)} style={styles.deleteButton}>Sil</button>
      </div>
    </div>
  );
}

export default TaskItem;