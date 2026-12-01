import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Encabezado from './components/encabezado.jsx';
import Pie from './components/pie.jsx';
import Inicio from './pages/inicio.jsx';
import Mascotas from './pages/Mascotas.jsx';
import DetalleMascota from './pages/DetalleMascota.jsx';
import Solicitud from './pages/Solicitud.jsx';
import Nuevo from './pages/Nuevo.jsx';
import './App.css';
function App() {
    return (
        <BrowserRouter>
            <Encabezado titulo="REFUGIO · HOGAR" />
            <main className="container py-4">
                <Routes>
                    <Route path="/" element={<Inicio />} />
                    <Route path="/mascotas" element={<Mascotas />} />
                    <Route path="/mascota/:id" element={<DetalleMascota />} />
                    <Route path="/solicitud/:id" element={<Solicitud />} />
                    <Route path="/nuevo" element={<Nuevo />} />
                    <Route path="*" element={<section><p className="ruta">Ruta no válida</p><h1>Página no encontrada</h1><p>La ruta que buscas no existe o ya no está disponible.</p><div className="panel p-4"><p className="display-2 fw-bold">404</p><h2>Parece que tomaste otro camino.</h2><p>Revisa la dirección o vuelve al inicio para seguir conociendo a nuestras mascotas.</p><div className="acciones d-flex flex-wrap gap-2"><Link className="btn btn-dark" to="/">Volver al inicio</Link><Link className="btn btn-outline-dark" to="/mascotas">Ver mascotas disponibles</Link></div></div></section>} />
                </Routes>
            </main>
            <Pie />
        </BrowserRouter>
    );
}
export default App;
