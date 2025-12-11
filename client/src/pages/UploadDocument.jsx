import axios from "axios";
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./UploadDocument.css"; // external CSS

export default function UploadDocument() {
  const [file, setFile] = useState(null);
  const { token } = useContext(AuthContext);

  const upload = async () => {
    if (!file) return alert("Please select a file");

    const form = new FormData();
    form.append("document", file);

    try {
      await axios.post("http://localhost:5000/api/auth/upload", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });

      alert("Document Uploaded!");
      setFile(null);
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-card">

        <h2 className="upload-title">Upload Document</h2>

        <div className="upload-box">
          <input
            type="file"
            className="file-input"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button className="upload-btn" onClick={upload}>
            Upload
          </button>
        </div>

      </div>
    </div>
  );
}
