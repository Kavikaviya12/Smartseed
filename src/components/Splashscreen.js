import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './SplashScreen.css';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/login"), 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-container">
      <img src="/logo.png" alt="Logo" className="logo" />
    </div>
  );
}
