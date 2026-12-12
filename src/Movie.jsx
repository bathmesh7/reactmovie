function Movie(props) {
  return (
    <>
      <div className="movies">
        <img src={props.poster} alt="Movie Poster" />

        <h1>{props.title}</h1>

        <h4>{props.year}</h4>

        <button>BOOK TICKET</button>
      </div>
    </>
  );
}

export default Movie;
