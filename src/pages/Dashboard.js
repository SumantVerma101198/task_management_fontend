import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  /* ---------------- LOAD TASKS ---------------- */
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(stored);
  }, []);

  /* ---------------- SAVE TASKS ---------------- */
  const saveTasks = (updated) => {
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  /* ---------------- ADD / UPDATE ---------------- */
  const handleSubmit = () => {
    if (!title.trim() || !description.trim() || !dueDate) return;

    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = {
        ...updated[editIndex],
        title,
        description,
        due_date: dueDate,
      };
      saveTasks(updated);
      setEditIndex(null);
    } else {
      const newTask = {
        title,
        description,
        status: "Pending",
        due_date: dueDate,
        created_at: new Date().toISOString(),
      };
      saveTasks([...tasks, newTask]);
    }

    resetForm();
  };

  /* ---------------- DELETE ---------------- */
  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    saveTasks(updated);
  };

  /* ---------------- EDIT ---------------- */
  const editTask = (index) => {
    const t = tasks[index];
    setTitle(t.title);
    setDescription(t.description);
    setDueDate(t.due_date);
    setEditIndex(index);
  };

  /* ---------------- STATUS TOGGLE ---------------- */
  const toggleStatus = (index) => {
    const updated = [...tasks];
    updated[index].status =
      updated[index].status === "Pending" ? "Completed" : "Pending";
    saveTasks(updated);
  };

  /* ---------------- LOGOUT ---------------- */
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
  };

  return (
    <div style={styles.container}>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <h3>📝 Task Manager</h3>
        <button onClick={logout} style={styles.logoutBtn}>Logout</button>
      </div>

      {/* Card */}
      <div style={styles.card}>
        <h2>{editIndex !== null ? "Update Task" : "Create Task"}</h2>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.textarea}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSubmit} style={styles.addBtn}>
          {editIndex !== null ? "Update Task" : "Add Task"}
        </button>

        <hr />

        {/* TASK LIST */}
        {tasks.length === 0 ? (
          <p style={styles.empty}>No tasks yet 🚀</p>
        ) : (
          tasks.map((t, index) => (
            <div key={index} style={styles.taskCard}>
              <h4>{t.title}</h4>
              <p>{t.description}</p>

              <p>
                <b>Status:</b>{" "}
                <span
                  style={{
                    color: t.status === "Completed" ? "green" : "orange",
                    cursor: "pointer",
                  }}
                  onClick={() => toggleStatus(index)}
                >
                  {t.status}
                </span>
              </p>

              <p><b>Due:</b> {t.due_date}</p>
              <p style={styles.date}>
                Created: {new Date(t.created_at).toLocaleString()}
              </p>

              <div style={styles.actions}>
                <button onClick={() => editTask(index)} style={styles.editBtn}>
                  Edit
                </button>
                <button onClick={() => deleteTask(index)} style={styles.deleteBtn}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;

/* ---------------- STYLES ---------------- */

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    padding: "20px",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    color: "#fff",
    marginBottom: "20px",
  },
  logoutBtn: {
    background: "#ff4d4d",
    border: "none",
    padding: "8px 14px",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
  },
  card: {
    background: "#fff",
    maxWidth: "700px",
    margin: "auto",
    padding: "25px",
    borderRadius: "10px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    height: "70px",
    marginBottom: "10px",
  },
  addBtn: {
    background: "#667eea",
    border: "none",
    padding: "10px",
    color: "#fff",
    width: "100%",
    cursor: "pointer",
  },
  empty: {
    textAlign: "center",
    color: "#777",
  },
  taskCard: {
    border: "1px solid #eee",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
  },
  date: {
    fontSize: "12px",
    color: "#777",
  },
  actions: {
    display: "flex",
    gap: "10px",
  },
  editBtn: {
    background: "#ffa500",
    border: "none",
    color: "#fff",
    padding: "6px 10px",
  },
  deleteBtn: {
    background: "#ff4d4d",
    border: "none",
    color: "#fff",
    padding: "6px 10px",
  },
};