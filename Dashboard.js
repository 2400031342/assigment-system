import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import "./App.css";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem("auth");
    if (!isAuth) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Welcome to Dashboard 🎉</h2>
          <p>This is a protected page.</p>
        </div>
      </div>
    </>
  );
}

export default Dashboard;