import axios from "axios";
import { useForm } from "react-hook-form";
import { loginSchema } from "../validation/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";  // <-- external CSS

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ resolver: zodResolver(loginSchema) });

  const submit = async (data) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", data);

      login(res.data.role, res.data.token);

      navigate(
        res.data.role === "admin"
          ? "/admin"
          : "/user"
      );
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h2 className="login-title">Login</h2>

        <form onSubmit={handleSubmit(submit)}>

          <div className="form-group">
            <label>Email</label>
            <input {...register("email")} placeholder="Enter your email" />
            <p className="error">{errors.email?.message}</p>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              {...register("password")}
              placeholder="Enter your password"
            />
            <p className="error">{errors.password?.message}</p>
          </div>

          <button className="btn-login" type="submit">Login</button>
        </form>

        <p className="redirect-text">
          Don't have an account?  
          <a href="/register"> Register</a>
        </p>
      </div>
    </div>
  );
}
