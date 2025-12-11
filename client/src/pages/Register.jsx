import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../validation/registerSchema";
import "./Register.css"; // external CSS
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ resolver: zodResolver(registerSchema) });

  const submit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", data);
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="reg-container">
      <div className="reg-card">

        <h2 className="reg-title">Create an Account</h2>

        <form onSubmit={handleSubmit(submit)}>

          {/* Username */}
          <div className="form-group">
            <label>Username</label>
            <input {...register("username")} placeholder="Enter username" />
            <p className="error">{errors.username?.message}</p>
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input {...register("email")} placeholder="Enter email" />
            <p className="error">{errors.email?.message}</p>
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              {...register("password")}
              placeholder="Enter password"
            />
            <p className="error">{errors.password?.message}</p>
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              {...register("confirmPassword")}
              placeholder="Confirm password"
            />
            <p className="error">{errors.confirmPassword?.message}</p>
          </div>

          {/* Register Button */}
          <button className="btn-register">Register</button>
        </form>

        <p className="redirect-text">
          Already have an account?{" "}
          <a href="/login"> Login</a>
        </p>
        
      </div>
    </div>
  );
}
