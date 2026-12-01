import {useState,useEffect} from 'react';
import {useParams,Link} from 'react-router-dom';
import Mensaje from '../components/Mensaje.jsx';
function Solicitud(){
    const {id}=useParams();
    const [mascota,setMascota]=useState(null);
    const [nombre,setNombre]=useState('');
    const [correo,setCorreo]=useState('');
    const [telefono,setTelefono]=useState('');
    const [motivo,setMotivo]=useState('');
    const [error,setError]=useState('');
    const [exito,setExito]=useState('');
    const [enviando,setEnviando]=useState(false);
    useEffect(()=>{setMascota(null);setError('');setExito('');fetch('http://localhost:3000/mascotas/'+id).then(r=>{if(!r.ok) throw new Error('Mascota no encontrada o no disponible');return r.json();}).then(datos=>setMascota(datos)).catch(err=>setError(err.message));},[id]);
    function guardar(e){
        e.preventDefault();setError('');setExito('');
        if(!nombre.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)||!telefono.trim()||!motivo.trim()){setError('Revisa los campos obligatorios y el correo.');return;}
        if(mascota.adoptado){setError('Esta mascota ya fue adoptada.');return;}
        setEnviando(true);
        fetch('http://localhost:3000/solicitudes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mascotaId:Number(id),nombre,correo,telefono,motivo})})
        .then(async respuesta=>{const datos=await respuesta.json();if(!respuesta.ok) throw new Error(datos.mensaje);return datos;})
        .then(()=>{setExito('Solicitud enviada. El refugio te contactará pronto.');setNombre('');setCorreo('');setTelefono('');setMotivo('');setEnviando(false);})
        .catch(err=>{setError(err.message);setEnviando(false);});
    }
    return <section><p className="ruta">Inicio / Mascotas / {mascota?mascota.nombre:'Detalle'} / Solicitud</p><h1>Solicitud de adopción</h1><p className="subtitulo">Cuéntanos sobre ti para comenzar el proceso de adopción.</p>
    {!mascota&&<Mensaje texto={error||'Cargando...'} tipo={error?'danger':'info'}/>}
    {mascota&&<div className="row g-4"><div className="col-md-4"><section className="panel p-3"><h2>Tu futuro compañero</h2><img className="foto" src={mascota.imagen||(mascota.especie==='Gato'?'/gato.svg':'/perro.svg')} alt={mascota.imagen?'Foto de '+mascota.nombre:''}/><h3 className="h5 mt-3">{mascota.nombre} · {mascota.adoptado?'Adoptado':'Disponible'}</h3><p>{mascota.especie} · {mascota.edad} años · {mascota.tamano}</p><p>Salud: {mascota.estadoSalud}</p><Link className="btn btn-outline-dark w-100" to={'/mascota/'+id}>Volver al detalle de {mascota.nombre}</Link></section></div><div className="col-md-8"><h2>Datos del solicitante</h2>{mascota.adoptado?<Mensaje texto="Esta mascota ya fue adoptada." tipo="warning"/>:<form onSubmit={guardar}><p className="small">* Todos los campos son obligatorios.</p><label htmlFor="nombre" className="form-label fw-bold">Nombre del solicitante *</label><input id="nombre" autoComplete="name" placeholder="Escribe tu nombre completo" className="form-control mb-3" required value={nombre} onChange={e=>setNombre(e.target.value)}/><div className="row"><div className="col-md-6"><label htmlFor="correo" className="form-label fw-bold">Correo *</label><input id="correo" type="email" autoComplete="email" placeholder="nombre@correo.com" className="form-control mb-3" required value={correo} onChange={e=>setCorreo(e.target.value)}/></div><div className="col-md-6"><label htmlFor="telefono" className="form-label fw-bold">Teléfono *</label><input id="telefono" type="tel" autoComplete="tel" placeholder="Ej.: 099 123 4567" className="form-control mb-3" required value={telefono} onChange={e=>setTelefono(e.target.value)}/></div></div><label htmlFor="motivo" className="form-label fw-bold">Motivo *</label><textarea id="motivo" rows="4" placeholder="¿Por qué quieres adoptar? Cuéntanos sobre el hogar y los cuidados que puedes ofrecerle." className="form-control mb-3" required value={motivo} onChange={e=>setMotivo(e.target.value)}/><Mensaje texto={error} tipo="danger"/><Mensaje texto={exito} tipo="success"/><button disabled={enviando} className="btn btn-dark w-100">{enviando?'Enviando...':'Enviar solicitud'}</button></form>}</div></div>}
    {!mascota&&error&&<Link to="/mascotas" className="btn btn-outline-dark">Volver al listado</Link>}</section>;
}
export default Solicitud;
