function Tarjeta(props) {
  return (
    <div className="card text-center mx-auto pt-5">
      <h1>{props.titulo}</h1>
      <p>Descripción: {props.descripcion}</p>
      <span>Categoría: {props.categoria}</span>
    </div>
  );
}

export default Tarjeta;
