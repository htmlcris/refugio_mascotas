function Mensaje({texto, tipo}) {
    if (!texto) return null;
    return <p role="alert" className={"alert alert-" + tipo}>{texto}</p>;
}
export default Mensaje;
