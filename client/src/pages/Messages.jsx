import { useEffect, useState } from "react";
import api from "../api";
export default function Messages() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get("/messages").then(r => setRows(r.data)); }, []);
  return (
    <>
      <div className="greet-row"><div><h1>Messages</h1><p className="muted">{rows.filter(m=>!m.read).length} unread</p></div></div>
      <div className="card">
        {rows.map(m=>(
          <div key={m.id} className={`msg-row ${m.read?"":"unread"}`}>
            <div className="avatar sm">{m.sender[0]}</div>
            <div className="msg-body">
              <div className="msg-top"><b>{m.sender}</b><span className="muted small">{m.date}</span></div>
              <div className="msg-subj">{m.subject}</div>
              <div className="muted small">{m.preview}</div>
            </div>
            {!m.read && <span className="dot"/>}
          </div>
        ))}
      </div>
    </>
  );
}