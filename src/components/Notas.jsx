import { useState } from "react";

export default function Notas() {
    const [notas, setNotas] = useState([]);
    const [nuevaNota, setNuevaNota] = useState("");

    const agregarNota = () => {
        if (nuevaNota.trim() !== "") {
            setNotas([...notas, nuevaNota]);
            setNuevaNota("");
        }
    };

    return (
        <section id="notas" className="w-screen py-20 bg-white text-gray-800 m-0 p-0">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-6">Mis Notas</h2>

                <div className="flex justify-center space-x-2 mb-6">
                    <input
                        type="text"
                        value={nuevaNota}
                        onChange={(e) => setNuevaNota(e.target.value)}
                        placeholder="Escribe una nota..."
                        className="border rounded-lg px-4 py-2 w-2/3"
                    />
                    <button
                        onClick={agregarNota}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Agregar
                    </button>
                </div>

                <ul className="space-y-3">
                    {notas.map((nota, index) => (
                        <li key={index} className="p-3 bg-gray-100 rounded-lg shadow">
                            {nota}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
