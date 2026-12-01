import { Link } from 'react-router-dom';
function CardMascota({id,nombre,especie,edad,tamano,estadoSalud,adoptado,imagen}) {
    return <article className="col-12 col-md-6 col-lg-4"><div className="card"><img className="card-img-top" src={imagen || (especie==='Gato'?'/gato.svg':'/perro.svg')} alt={imagen?'Foto de '+nombre:''}/><div className="card-body d-flex flex-column"><p className="estado mb-1">{adoptado?'Adoptado':'Disponible'}</p><h2>{nombre}</h2><p className="mb-1">Especie: {especie}</p><p className="mb-1">Edad: {edad} años</p><p className="mb-1">Tamaño: {tamano}</p><p>Salud: {estadoSalud}</p><Link className="btn btn-outline-dark mt-auto" to={'/mascota/'+id}>Ver detalle de {nombre}</Link></div></div></article>;
}
export default CardMascota;
