import { useState, useEffect } from 'react';
import CardMascota from '../components/CardMascota.jsx';
import Mensaje from '../components/Mensaje.jsx';
function Mascotas(){
    const [texto,setTexto] = useState('');
    const [mascotas,setMascotas] = useState([]);
    const [cargando,setCargando] = useState(true);
    const [error,setError] = useState('');
    function cargar(buscar){
        setCargando(true); setError('');
        fetch('http://localhost:3000/mascotas?buscar='+encodeURIComponent(buscar))
        .then(respuesta=>{if(!respuesta.ok) throw new Error('No se pudieron cargar las mascotas'); return respuesta.json();})
        .then(datos=>{setMascotas(datos);setCargando(false);})
        .catch(err=>{setError(err.message);setCargando(false);});
    }
    useEffect(()=>{cargar('');},[]);
    function buscar(e){e.preventDefault();cargar(texto);}
    function limpiar(){setTexto('');cargar('');}
    const disponibles=mascotas.filter(item=>!item.adoptado).length;
    return <section><p className="ruta">Inicio / Mascotas</p><h1>Mascotas en adopción</h1><p className="subtitulo">Encuentra un compañero y conoce su historia.</p>
    <form onSubmit={buscar} className="mb-3"><label htmlFor="buscar" className="form-label fw-bold">Buscar por nombre o especie</label><div className="row g-2"><div className="col-sm"><input id="buscar" placeholder="Ej.: Luna o gato" className="form-control" value={texto} onChange={e=>setTexto(e.target.value)}/></div><div className="col-sm-auto d-grid"><button disabled={cargando} className="btn btn-dark px-4">Buscar</button></div>{texto&&<div className="col-sm-auto d-grid"><button type="button" disabled={cargando} className="btn btn-outline-dark" onClick={limpiar}>Limpiar</button></div>}</div></form>
    <Mensaje texto={cargando?'Cargando mascotas...':''} tipo="info"/>{error&&<div className="panel p-3"><Mensaje texto="No pudimos cargar las mascotas." tipo="danger"/><button className="btn btn-outline-dark" onClick={()=>cargar(texto)}>Reintentar</button></div>}
    {!cargando&&!error&&<><p role="status" className="fw-bold small">{mascotas.length} mascotas · {disponibles} disponibles · {mascotas.length-disponibles} adoptadas</p>{mascotas.length===0&&<p>No hay mascotas que coincidan con la búsqueda.</p>}<div className="row g-3">{mascotas.map(item=><CardMascota key={item.id} id={item.id} nombre={item.nombre} especie={item.especie} edad={item.edad} tamano={item.tamano} estadoSalud={item.estadoSalud} adoptado={item.adoptado} imagen={item.imagen}/>)}</div></>}
    </section>;
}
export default Mascotas;
