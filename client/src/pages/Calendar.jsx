import { useEffect, useState } from "react";
import api from "../api";
const typeColor = { meeting:"blue", task:"amber", finance:"green", marketing:"red" };
export default function Calendar() {
  const [events, setEvents] = useState([]);
  useEffect(() => { api.get("/events").then(r => setEvents(r.data)); }, []);
  return (
    <>
      <div className="greet-row"><div><h1>Calendar</h1><p className="muted">Upcoming events & tasks</p></div></div>
      <div className="card">
        {events.map(e=>(
          <div key={e.id} className="event-row">
            <div className="event-date"><b>{new Date(e.date).getDate()}</b><span className="small">{new Date(e.date).toLocaleString('en',{month:'short'})}</span></div>
            <div style={{flex:1}}><b>{e.title}</b></div>
            <span className={`badge ${typeColor[e.type]}`}>{e.type}</span>
          </div>
        ))}
      </div>
    </>
  );
}