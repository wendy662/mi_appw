import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-indigo-600 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        <div className="text-xl font-bold">Mi App</div>

        
        <ul className="hidden md:flex gap-6">
          <li><a href="#" className="hover:underline">Inicio</a></li>
          <li><a href="#" className="hover:underline">Servicios</a></li>
          <li><a href="#" className="hover:underline">Contacto</a></li>
        </ul>

        
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "🍔"}
        </button>
      </div>

      
      {open && (
        <ul className="flex flex-col items-center gap-4 mt-4 md:hidden bg-indigo-700 p-4 rounded-lg">
          <li><a href="#" className="hover:underline">Inicio</a></li>
          <li><a href="#" className="hover:underline">Servicios</a></li>
          <li><a href="#" className="hover:underline">Contacto</a></li>
        </ul>
      )}
    </nav>
  );
}
