import "./App.css";
import AppHeader from "./AppHeader";
import MovieCard from "./MovieCard";
import LikeCounter from "./LikeCounter";

function App() {
  return (
    <div>
      <AppHeader />
      <MovieCard title="Inception" year={2010} genre="Sci-Fi" isWatched={true}/>
      <MovieCard title="Avengers: Endgame" year={2019} genre="Action" isWatched={true}/>
      <MovieCard title="Barbie" year={2023} genre="Comedy" isWatched={true}/>
      <LikeCounter />
    </div>
  );
}

export default App;