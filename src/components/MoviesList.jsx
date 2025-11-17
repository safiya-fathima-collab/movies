function MoviesList() {
  const movies = [
    {
      title: "Inception",
      genre: "Sci-Fi",
      reason: "I love the mind-bending story and stunning visuals."
    },
    {
      title: "The Dark Knight",
      genre: "Action",
      reason: "The acting and the intense plot make it unforgettable."
    },
    {
      title: "Forrest Gump",
      genre: "Drama",
      reason: "Its heartwarming story always inspires me."
    },
    {
      title: "The Avengers",
      genre: "Action",
      reason: "The teamwork and action scenes are thrilling."
    }
  ];

  return (
    <section>
      <h2>My Top Movies</h2>
      {movies.map((movie, index) => (
        <div key={index}>
          <h3>{movie.title}</h3>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Why I love it:</strong> {movie.reason}</p>
        </div>
      ))}
    </section>
  );
}

export default MoviesList;
