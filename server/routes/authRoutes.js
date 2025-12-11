import express from "express";
import { register, login } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { roleCheck } from "../middleware/role.js";
import { upload } from "../middleware/upload.js";
import User from "../models/User.js";

const router = express.Router();


router.post("/register", register);
router.post("/login", login);

router.post("/upload", protect, upload.single("document"), async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { document: req.file.filename, documentStatus: "pending" },
    { new: true }
  );
  res.json({ message: "Uploaded", user });
});

router.get("/documents", protect, roleCheck(["admin"]), async (req, res) => {
  const docs = await User.find({ role: "user" });
  res.json(docs);
});

router.put("/approve/:id", protect, roleCheck(["admin"]), async (req, res) => {
  const u = await User.findByIdAndUpdate(
    req.params.id,
    { documentStatus: "approved" },
    { new: true }
  );
  res.json(u);
});

router.put("/reject/:id", protect, roleCheck(["admin"]), async (req, res) => {
  const u = await User.findByIdAndUpdate(
    req.params.id,
    { documentStatus: "rejected" },
    { new: true }
  );
  res.json(u);
});

export default router;
