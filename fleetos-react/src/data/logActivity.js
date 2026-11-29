import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export function logActivity(companyId, user, action, args) {
  if (!companyId || !user) return;

  const first = args[0];
  const data = args.find((item) => item && typeof item === "object");
  const label = data
    ? String(data.registration || data.name || data.document || data.title || data.type || "")
    : "";
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  setDoc(doc(db, "companies", companyId, "auditLog", id), {
    id,
    at: Date.now(),
    uid: user.uid,
    email: user.email || "",
    action,
    target: label,
    targetId: first && typeof first === "object" ? "" : String(first ?? ""),
  }).catch((error) => console.error("audit", error));
}
