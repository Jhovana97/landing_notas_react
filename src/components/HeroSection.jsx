export default function HeroSection() {
    return (
        <section
            id="hero"
            className="w-screen h-screen flex flex-col justify-center items-center bg-gradient-to-r from-red-500 to-indigo-600 text-white m-0 p-0"
        >
            <h1 className="text-5xl font-bold mb-6">Bienvenido a mi página de notas </h1>
            <p className="text-lg mb-6">en esta pagina pon tus notas interactivas</p>
            <a
                href="#comentarios"
                className="px-6 py-3 bg-white text-blue-600 rounded-full shadow-lg hover:bg-gray-200 transition"
            >
                Ir a comentarios
            </a>
            
        </section>
    );
}
