export default function Comentarios() {
    return (
        <section
            id="comentarios"
            className="w-screen py-20 bg-gray-100 text-gray-800 m-0 p-0"
        >
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-8">Comentarios</h2>
                <div className="space-y-4">
                    <div className="p-4 bg-white rounded-lg shadow">
                        Me encantó esta página.
                    </div>
                    <div className="p-4 bg-white rounded-lg shadow">
                        Muy útil y fácil de navegar.
                    </div>
                    <div className="p-4 bg-white rounded-lg shadow">
                        💡 Gran idea con las notas.
                    </div>
                </div>
            </div>
        </section>
    );
}
