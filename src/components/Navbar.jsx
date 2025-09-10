export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
                <div className="text-2xl font-bold text-blue-600">Jhovis</div>
                <ul className="flex space-x-10 text-lg">
                    <li>
                        <a href="#hero" className="hover:text-blue-600">Inicio</a>
                    </li>
                    <li>
                        <a href="Notas.jsx" className="hover:text-blue-600">Notas</a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
