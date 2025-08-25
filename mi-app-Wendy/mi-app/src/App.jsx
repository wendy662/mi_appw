import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-8">
        <h1 className="text-3xl font-bold text-black-600 text-center">
          Bienvenido a Mi App 🚀
        </h1>
        <p className="mt-4 text-gray-700 text-center">
          Aquí va el contenido de la página.
        </p>
      </main>
    </div>
  );
}
