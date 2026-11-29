import { useEffect, useState } from "react";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/useAuth";
import "../Team/Team.css";

const describe = (action) => {
  const words = String(action).replace(/([A-Z])/g, " $1").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

function Activity() {
  const { companyId, role } = useAuth();
  const isAdmin = role === "admin";
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!companyId || !isAdmin) return undefined;
    return onSnapshot(
      query(collection(db, "companies", companyId, "auditLog"), orderBy("at", "desc"), limit(200)),
      (snap) => setItems(snap.docs.map((item) => item.data())),
      (err) => console.error("audit", err),
    );
  }, [companyId, isAdmin]);

  if (!isAdmin) {
    return <div className="team-page"><p className="team-hint">Only administrators can see the activity log.</p></div>;
  }

  return (
    <div className="team-page">
      <p className="team-sub">Who changed what, most recent first (last 200 changes).</p>
      <section className="team-card">
        <h2>Activity</h2>
        {items.length === 0 && <p className="team-hint">No activity recorded yet.</p>}
        {items.map((item) => (
          <div className="team-row" key={item.id}>
            <span className="team-email">
              <strong>{describe(item.action)}</strong>
              {item.target ? ` - ${item.target}` : ""}
              <br />
              <small>{item.email}</small>
            </span>
            <span className="team-role">{new Date(item.at).toLocaleString("de-DE")}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Activity;
