import TaskItem from "./TaskItem";

const styles = {
  listContainer: {
    marginTop: "20px",
    width: "100%",
  },
  emptyMessage: {
    textAlign: "center",
    color: "#7f8c8d",
    fontStyle: "italic",
    fontSize: "16px",
    marginTop: "20px"
  }
};

function TaskList({ tasks, deleteTask, updateTask }) {
  return (
    <div style={styles.listContainer}>
      {}
      {tasks.length === 0 ? (
        <p style={styles.emptyMessage}>Henüz bir görev eklemedin. Hadi bir tane ekle! 🚀</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            updateTask={updateTask}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;