function MovieCard(props) {

  return (
    <div>
      <h2>{props.title}</h2>
      <p> {props.year}</p>
      <p> {props.genre}</p>
      <p> {props.isWatched}</p>
    </div>
  );
}

export default MovieCard;