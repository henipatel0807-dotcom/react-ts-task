import { useEffect, useState } from "react";
import API from "./api";
import "./style.css";

function Dashboard({ setIsLogin }: any) {
  const [data, setData] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const token = localStorage.getItem("token");

  // ✅ GET DATA
  const loadData = async () => {
    try {
      const res = await API.get("/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("DATA:", res.data);
      setData(res.data);
    } catch (err) {
      console.log("LOAD ERROR:", err);
      alert("Dashboard load error ❌");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ✅ ADD DATA
  const addItem = async () => {
    if (!name || !email) {
      alert("Enter all fields ❌");
      return;
    }

    try {
      await API.post(
        "/dashboard",
        { name, email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setName("");
      setEmail("");
      loadData();
    } catch (err: any) {
      console.log("ADD ERROR:", err.response?.data);
      alert("Add failed ❌");
    }
  };

  // ✅ DELETE
  const deleteItem = async (id: string) => {
    try {
      await API.delete(`/dashboard/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      loadData();
    } catch {
      alert("Delete failed ❌");
    }
  };

  // ✅ EDIT
  const editItem = async (id: string) => {
    const newName = prompt("Enter new name");
    const newEmail = prompt("Enter new email");

    if (!newName || !newEmail) return;

    try {
      await API.put(
        `/dashboard/${id}`,
        { name: newName, email: newEmail },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      loadData();
    } catch {
      alert("Edit failed ❌");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsLogin(false);
  };

  return (
    <div className="dashboard">
      <h2>🚀 Dashboard</h2>

      <button onClick={logout}>Logout</button>

      {/* ADD FORM */}
      <div className="add-box">
        <input
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={addItem}>Add</button>
      </div>

      {/* DATA */}
      {data.map((item) => (
        <div key={item._id} className="card">
          <h3>{item.name}</h3>
          <p>{item.email}</p>

          <div>
            <button onClick={() => editItem(item._id)}>Edit</button>
            <button onClick={() => deleteItem(item._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;