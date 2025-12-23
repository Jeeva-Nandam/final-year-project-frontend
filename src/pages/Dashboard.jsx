import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await API.get("/dashboard");
      } catch {
        navigate("/");
      }
    };
    checkAuth();
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="text-2xl font-bold">
        Hi {user?.email} 👋
      </h1>
    </div>
  );
};

export default Dashboard;
