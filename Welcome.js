import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", paddingTop: "100px" }}>
      <h1>Welcome to Disaster Management</h1>
      <p>Choose your role:</p>

      <button onClick={() => navigate("/survivor")} style={styles.button}>
        Survivor
      </button>

      <button onClick={() => navigate("/rescue")} style={styles.button}>
        Rescue Team
      </button>

      <button onClick={() => navigate("/NDRF_SIGNUP")} style={styles.button}>
        NDRF
      </button>
    </div>
  );
}

const styles = {
  button: {
    margin: "10px",
    padding: "15px 25px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#4f46e5",
    color: "white",
  },
};
