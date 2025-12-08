import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Header: React.FC = () => {
  const [now, setNow] = useState(new Date());
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const onProfile = () => {
    setOpen(false);
    navigate("/profile");
  };

  const onLogout = () => {
    setOpen(false);
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white/5 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold">Smart Bus Scheduling System</h1>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="text-white">{now.toLocaleString()}</div>
        <button title="Notifications" className="p-2 rounded-md hover:bg-gray-100">🔔</button>

        <div className="relative" ref={menuRef}>
          <div className="flex items-center gap-2 cursor-pointer select-none" onClick={() => setOpen((s) => !s)}>
            <div className="text-sm">Admin</div>
            <button
              aria-haspopup="true"
              aria-expanded={open}
              className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white"
              title="Account menu"
            >
              A
            </button>
          </div>

          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded shadow-lg z-50">
              <button onClick={onProfile} className="w-full text-left px-4 py-2 hover:bg-gray-100">Profile</button>
              <button onClick={onLogout} className="w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;











/*import React, { useEffect, useState } from "react";

const Header: React.FC = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white/5 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold">Smart Bus Scheduling System</h1>
        <input
          placeholder="Search buses, routes, schedules..."
          className="border rounded-md px-3 py-1 w-64 text-sm bg-transparent"
        />
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="text-gray-200">{now.toLocaleString()}</div>
        <button title="Notifications" className="p-2 rounded-md hover:bg-white/5">🔔</button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-600" />
          <div className="text-sm">Admin</div>
        </div>
      </div>
    </header>
  );
};

export default Header;*/