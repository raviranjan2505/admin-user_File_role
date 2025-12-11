import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./AdminDocuments.css"; // external CSS

export default function AdminDocuments() {
  const [list, setList] = useState([]);
  const { token } = useContext(AuthContext);

  const load = async () => {
    const res = await axios.get("http://localhost:5000/api/auth/documents", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setList(res.data);
  };

  const approve = async (id) => {
    await axios.put(
      `http://localhost:5000/api/auth/approve/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    load();
  };

  const reject = async (id) => {
    await axios.put(
      `http://localhost:5000/api/auth/reject/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="admin-doc-container">
      <div className="admin-doc-card">
        <h2 className="admin-title">User Uploaded Documents</h2>

        <div className="doc-list">
          {list.map((u) => (
            <div className="doc-item" key={u._id}>
              <div className="doc-info">
                <h3>{u.username}</h3>
                <p className="status">
                  Status:{" "}
                  <span className={`status-badge ${u.documentStatus}`}>
                    {u.documentStatus}
                  </span>
                </p>
              </div>

              {u.document && (
                <img
                  src={`http://localhost:5000/uploads/${u.document}`}
                  className="doc-image"
                  alt="Document"
                />
              )}

              <div className="actions">
                <button
                  className="btn approve-btn"
                  onClick={() => approve(u._id)}
                >
                  Approve
                </button>
                <button
                  className="btn reject-btn"
                  onClick={() => reject(u._id)}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}

          {list.length === 0 && (
            <p className="no-data">No documents submitted yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
