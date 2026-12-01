import {useState,useEffect} from 'react';
import {useParams,Link} from 'react-router-dom';
import Mensaje from '../components/Mensaje.jsx';
function DetalleMascota(){
    const {id}=useParams();
    const [mascota,setMascota]=useState(null);
    const [error,setError]=useState('');
    useEffect(()=>{setMascota(null);setError('');fetch('http://localhost:3000/mascotas/'+id).then(respuesta=>{if(!respuesta.ok) throw new Error('No se encontró la mascota');return respuesta.json();}).then(datos=>setMascota(datos)).catch(err=>setError(err.message));},[id]);
    if(error) return <section><h1>Detalle de mascota</h1><Mensaje texto={error} tipo="danger"/><Link to="/mascotas">Volver al listado</Link></section>;
    if(!mascota) return <section><h1>Detalle de mascota</h1><Mensaje texto="Cargando..." tipo="info"/></section>;
    return <section><p className="ruta">Inicio / Mascotas / {mascota.nombre}</p><h1>Conoce a {mascota.nombre}</h1><p className="subtitulo">{mascota.adoptado?'Una historia con un nuevo hogar.':'Un compañero listo para encontrar un hogar.'}</p><div className="row g-4 align-items-start"><div className="col-md-6"><img className="foto" src={mascota.imagen||(mascota.especie==='Gato'?'/gato.svg':'/perro.svg')} alt={mascota.imagen?'Foto de '+mascota.nombre:''}/></div><div className="col-md-6"><p className="estado">{mascota.adoptado?'Adoptado':'Disponible'}</p><h2>{mascota.nombre}</h2><p>Especie: {mascota.especie}</p><p>Edad: {mascota.edad} años</p><p>Tamaño: {mascota.tamano}</p><p>Salud: {mascota.estadoSalud}</p><h3 className="h5">Sobre {mascota.nombre}</h3><p>{mascota.descripcion||'Consulta al refugio para conocer más sobre esta mascota.'}</p>{!mascota.adoptado&&<><Link className="btn btn-dark w-100" to={'/solicitud/'+id}>Solicitar adopción</Link><p className="small mt-2">El refugio revisará tu solicitud y se pondrá en contacto contigo.</p></>}</div></div><Link className="btn btn-outline-dark w-100 mt-3" to="/mascotas">Volver al listado de mascotas</Link>{mascota.adoptado&&<div className="panel p-3 mt-3"><h2 className="h5">Esta mascota ya fue adoptada</h2><p className="mb-0">Esta mascota ya encontró un hogar. No se aceptan nuevas solicitudes.</p></div>}</section>;
}
export default DetalleMascota;
