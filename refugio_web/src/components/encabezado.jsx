import { NavLink, useLocation } from 'react-router-dom';
function Encabezado({titulo}) {
    const {pathname} = useLocation();
    const catalogo = pathname.startsWith('/mascota') || pathname.startsWith('/solicitud/');
    return <header><nav className="navbar" aria-label="Navegación principal"><div className="container d-flex flex-wrap gap-2 py-2">
        <NavLink className="navbar-brand" to="/">{titulo}</NavLink>
        <div className="nav flex-nowrap"><NavLink end className="nav-link" to="/">Inicio</NavLink><NavLink className={catalogo?'nav-link active':'nav-link'} to="/mascotas">Mascotas</NavLink><NavLink className="nav-link" to="/nuevo">Registrar mascota</NavLink></div>
    </div></nav></header>;
}
export default Encabezado;
