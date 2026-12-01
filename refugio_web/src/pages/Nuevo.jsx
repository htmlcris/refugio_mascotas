import {useState} from 'react';
import {Link} from 'react-router-dom';
import Mensaje from '../components/Mensaje.jsx';
function Nuevo(){
    const [nombre,setNombre]=useState('');
    const [especie,setEspecie]=useState('');
    const [edad,setEdad]=useState('');
    const [tamano,setTamano]=useState('');
    const [salud,setSalud]=useState('');
    const [descripcion,setDescripcion]=useState('');
    const [adoptado,setAdoptado]=useState(false);
    const [imagen,setImagen]=useState('');
    const [error,setError]=useState('');
    const [exito,setExito]=useState('');
    const [enviando,setEnviando]=useState(false);
    function guardar(e){
        e.preventDefault();setError('');setExito('');
        if(!nombre.trim()||!salud.trim()||edad===''||Number(edad)<0||!especie||!tamano){setError('Completa los datos obligatorios');return;}
        setEnviando(true);
        fetch('http://localhost:3000/mascotas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nombre,especie,edad:Number(edad),tamano,estadoSalud:salud,descripcion,adoptado,imagen})})
        .then(async respuesta=>{const datos=await respuesta.json();if(!respuesta.ok) throw new Error(datos.mensaje);return datos;})
        .then(()=>{setExito('Mascota registrada correctamente');setNombre('');setEspecie('');setEdad('');setTamano('');setSalud('');setDescripcion('');setAdoptado(false);setImagen('');setEnviando(false);})
        .catch(err=>{setError(err.message);setEnviando(false);});
    }
    return <section><p className="ruta">Inicio / Registrar mascota</p><h1>Registrar mascota</h1><p className="subtitulo">Añade la información de una mascota al refugio.</p><form className="panel p-3 p-md-4" onSubmit={guardar}><h2>Datos de la mascota</h2><p className="small">* Todos los campos marcados son obligatorios.</p><div className="row g-3">
    <div className="col-md-6"><label htmlFor="nombre" className="form-label fw-bold">Nombre *</label><input id="nombre" className="form-control" placeholder="Escribe el nombre" required value={nombre} onChange={e=>setNombre(e.target.value)}/></div>
    <div className="col-md-6"><label htmlFor="especie" className="form-label fw-bold">Especie *</label><select id="especie" className="form-select" required value={especie} onChange={e=>setEspecie(e.target.value)}><option value="">Seleccionar especie</option><option>Perro</option><option>Gato</option><option>Otro</option></select></div>
    <div className="col-md-6"><label htmlFor="edad" className="form-label fw-bold">Edad en años *</label><input id="edad" type="number" min="0" step="any" className="form-control" placeholder="Ej.: 2 o 0.5 para seis meses" required value={edad} onChange={e=>setEdad(e.target.value)}/></div>
    <div className="col-md-6"><label htmlFor="tamano" className="form-label fw-bold">Tamaño *</label><select id="tamano" className="form-select" required value={tamano} onChange={e=>setTamano(e.target.value)}><option value="">Seleccionar tamaño</option><option>Pequeño</option><option>Mediano</option><option>Grande</option></select></div>
    <div className="col-md-6"><label htmlFor="salud" className="form-label fw-bold">Estado de salud *</label><input id="salud" className="form-control" placeholder="Ej.: vacunada y esterilizada" required value={salud} onChange={e=>setSalud(e.target.value)}/></div>
    <div className="col-md-6"><label htmlFor="estado" className="form-label fw-bold">Estado inicial *</label><select id="estado" className="form-select" value={adoptado?'true':'false'} onChange={e=>setAdoptado(e.target.value==='true')}><option value="false">Disponible</option><option value="true">Adoptado</option></select></div>
    <div className="col-md-6"><label htmlFor="descripcion" className="form-label">Descripción</label><textarea id="descripcion" className="form-control" value={descripcion} onChange={e=>setDescripcion(e.target.value)}/></div><div className="col-md-6"><label htmlFor="imagen" className="form-label">URL o ruta de imagen (opcional)</label><input id="imagen" className="form-control" value={imagen} onChange={e=>setImagen(e.target.value)}/></div></div>
    <div className="mt-3"><Mensaje texto={error} tipo="danger"/><Mensaje texto={exito} tipo="success"/></div><div className="row g-2 mt-2"><div className="col-md-6 d-grid"><button disabled={enviando} className="btn btn-dark">{enviando?'Guardando...':'Registrar mascota'}</button></div><div className="col-md-6 d-grid"><Link className="btn btn-outline-dark" to="/">Cancelar y volver al inicio</Link></div></div></form></section>;
}
export default Nuevo;
