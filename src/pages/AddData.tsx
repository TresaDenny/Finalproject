
import React, { useEffect, useState } from "react";

type Entry = {
  id: string;
  busNo: string;   //busId
  busType: string;
  routeId: string;
  routeName: string;
  driverName: string;
  conductorName: string;
  departureTime: string;
  arrivalTime: string;
  busAge?: number | "";
  condition: "Good" | "Average" | "Poor";
  status: "Active" | "Under Maintenance" | "Delayed" | "Idle";
  capacity?: number | "";
  avgOccupancy?: number | "";
  lastMaintenance?: string;
};

const BUS_TYPES = [
  "Ordinary Service",
  "Fast Passenger",
  "Super Fast",
  "Super Express",
  "Limited Stop",
  "Town Service",
  "Ordinary",
  "Super Deluxe",
  "Swift Service",
  "Express",
];

const STORAGE_KEY = "admin_data_entries_v1";

const AdminDataInput: React.FC = () => {
  const empty: Entry = {
    id: "",
    busNo: "",
    busType: BUS_TYPES[0],
    routeId: "",
    routeName: "",
    driverName: "",
    conductorName: "",
    departureTime: "",
    arrivalTime: "",
    busAge: "",
    condition: "Good",
    status: "Active",
    capacity: "",
    avgOccupancy: "",
    lastMaintenance: "",
  };

  const [form, setForm] = useState<Entry>(empty);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setEntries(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const update = <K extends keyof Entry>(k: K, v: Entry[K]) =>
    setForm((s) => ({ ...s, [k]: v }));

  const resetForm = () => {
    setForm({ ...empty });
    setEditingId(null);
  };

  const validate = (): string | null => {
    if (!form.busNo.trim()) return "Bus ID is required.";
    if (!form.routeId.trim()) return "Route ID is required.";
    return null;
  };

  const onSave = (e?: React.FormEvent) => {
    e?.preventDefault();
    const err = validate();
    if (err) return alert(err);

    if (editingId) {
      setEntries((prev) => prev.map((p) => (p.id === editingId ? { ...form, id: editingId } : p)));
      setEditingId(null);
    } else {
      const id = String(Date.now());
      setEntries((prev) => [{ ...form, id }, ...prev]);
    }
    resetForm();
  };

  const onEdit = (id: string) => {
    const item = entries.find((e) => e.id === id);
    if (!item) return;
    setForm(item);
    setEditingId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onDelete = (id: string) => {
    if (!confirm("Delete this entry?")) return;
    setEntries((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) resetForm();
  };

  const onClearAll = () => {
    if (!confirm("Clear all entries?")) return;
    setEntries([]);
    localStorage.removeItem(STORAGE_KEY);
    resetForm();
  };

  return (
    <div className="min-h-screen flex items-start justify-center p-8 bg-gray-50">
      <div className="w-full max-w-3xl bg-white rounded shadow p-6 text-black">
        <h2 className="text-2xl font-semibold mb-4 text-center">Admin — Data Input (Predictions)</h2>

        <form onSubmit={onSave} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Bus ID</span>
              <input value={form.busNo} onChange={(e) => update("busNo", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>

            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Bus Type</span>
              <select value={form.busType} onChange={(e) => update("busType", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black">
                {BUS_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Route ID</span>
              <input value={form.routeId} onChange={(e) => update("routeId", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Route Name</span>
              <input value={form.routeName} onChange={(e) => update("routeName", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Driver Name / ID</span>
              <input value={form.driverName} onChange={(e) => update("driverName", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Conductor Name / ID</span>
              <input value={form.conductorName} onChange={(e) => update("conductorName", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Departure Time</span>
              <input type="datetime-local" value={form.departureTime} onChange={(e) => update("departureTime", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Expected Arrival Time</span>
              <input type="datetime-local" value={form.arrivalTime} onChange={(e) => update("arrivalTime", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Bus Age (years)</span>
              <input type="number" value={form.busAge ?? ""} onChange={(e) => update("busAge", e.target.value === "" ? "" : Number(e.target.value))} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Condition</span>
              <select value={form.condition} onChange={(e) => update("condition", e.target.value as Entry["condition"])} className="mt-1 border rounded px-3 py-2 text-black">
                <option>Good</option>
                <option>Average</option>
                <option>Poor</option>
              </select>
            </label>

            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Current Status</span>
              <select value={form.status} onChange={(e) => update("status", e.target.value as Entry["status"])} className="mt-1 border rounded px-3 py-2 text-black">
                <option>Active</option>
                <option>Under Maintenance</option>
                <option>Delayed</option>
                <option>Idle</option>
              </select>
            </label>

            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Capacity</span>
              <input type="number" value={form.capacity ?? ""} onChange={(e) => update("capacity", e.target.value === "" ? "" : Number(e.target.value))} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Average Occupancy (%)</span>
              <input type="number" value={form.avgOccupancy ?? ""} onChange={(e) => update("avgOccupancy", e.target.value === "" ? "" : Number(e.target.value))} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
            <label className="flex flex-col text-black">
              <span className="text-sm text-black">Last Maintenance Date</span>
              <input type="date" value={form.lastMaintenance ?? ""} onChange={(e) => update("lastMaintenance", e.target.value)} className="mt-1 border rounded px-3 py-2 text-black" />
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            {editingId ? (
              <button type="submit" className="bg-yellow-600 text-white px-4 py-2 rounded">Update</button>
            ) : (
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Save</button>
            )}

            <button type="button" onClick={resetForm} className="px-3 py-2 border rounded">Reset</button>
            <button type="button" onClick={onClearAll} className="px-3 py-2 border rounded text-red-600">Clear All</button>
          </div>
        </form>

        <hr className="my-6" />

        <div>
          <h3 className="font-semibold mb-3 text-black">Entries ({entries.length})</h3>
          <div className="overflow-auto">
            <table className="min-w-full text-sm border-collapse">
              <thead>
                <tr className="text-left bg-gray-100 text-black">
                  <th className="p-2 text-black">Bus</th>
                  <th className="p-2 text-black">Route</th>
                  <th className="p-2 text-black">Depart</th>
                  <th className="p-2 text-black">Arrive</th>
                  <th className="p-2 text-black">Cond</th>
                  <th className="p-2 text-black">Status</th>
                  <th className="p-2 text-black">Actions</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((r) => (
                  <tr key={r.id} className="border-t text-black">
                    <td className="p-2 text-black">{r.busNo} — {r.busType}</td>
                    <td className="p-2 text-black">{r.routeId} {r.routeName && <>/ {r.routeName}</>}</td>
                    <td className="p-2 text-black">{r.departureTime}</td>
                    <td className="p-2 text-black">{r.arrivalTime}</td>
                    <td className="p-2 text-black">{r.condition}</td>
                    <td className="p-2 text-black">{r.status}</td>
                    <td className="p-2">
                      <button onClick={() => onEdit(r.id)} className="mr-2 px-2 py-1 bg-blue-600 text-white rounded text-xs">Edit</button>
                      <button onClick={() => onDelete(r.id)} className="px-2 py-1 bg-red-600 text-white rounded text-xs">Delete</button>
                    </td>
                  </tr>
                ))}
                {entries.length === 0 && (
                  <tr><td colSpan={7} className="p-4 text-center text-black">No entries yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDataInput;
