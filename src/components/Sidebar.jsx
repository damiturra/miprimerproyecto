import { useState } from "react";

const Sidebar = () => {
    const [contador, setContador] = useState(0);

    function aumentarContador() {
        setContador((numeroActual) => numeroActual + 1);
    }

    function disminuirContador() {
        setContador((numeroActual) => (numeroActual > 0 ? numeroActual - 1 : 0));
    }

    function reinicioContador() {
        setContador(0);
    }

    return (
        <aside className="w-64 bg-gray-100 p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">SideBar</h2>
            <p className="mb-4 text-gray-700">Este SideBar registra la cantidad de clicks</p>

            <div className="mb-4">
                <p className="font-semibold">Cantidad de clicks:</p>
                <p className="text-2xl text-blue-600">{contador}</p>
            </div>

            <div className="space-y-2">
                <button
                    onClick={aumentarContador}
                    className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-black transition"
                >
                    Aumentar
                </button>
                <button
                    onClick={disminuirContador}
                    className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-red-500 transition"
                >
                    Disminuir
                </button>
                <button
                    onClick={reinicioContador}
                    className="w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-red-500 transition"
                >
                    Reiniciar
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;