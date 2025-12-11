import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },

  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user"
  },

  document: { type: String, default: null },
  documentStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  }
});

export default mongoose.model("User", userSchema);
