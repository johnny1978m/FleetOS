import { useAuth } from "../../context/useAuth";
import { useFleet } from "../../context/useFleet";

function BackupButton() {
  const { role, user } = useAuth();
  const fleet = useFleet();

  if (role !== "admin") return null;

  const download = () => {
    const backup = {
      app: "FleetOS Pro",
      exportedAt: new Date().toISOString(),
      exportedBy: user?.email || "",
      vehicles: fleet.vehicles,
      documents: fleet.documents,
      costs: fleet.costs,
      drivers: fleet.drivers,
      incidents: fleet.incidents,
      odometer: fleet.odometer,
      serviceHistory: fleet.serviceHistory,
      settings: fleet.settings,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `fleetos-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  return (
    <section className="settings-backup">
      <h2>Backup</h2>
      <p>Download all your fleet data as one file. Keep it somewhere safe.</p>
      <button type="button" className="vehicles-save-button" onClick={download}>Download backup</button>
    </section>
  );
}

export default BackupButton;
