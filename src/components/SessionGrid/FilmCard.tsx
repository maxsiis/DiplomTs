import { useDrag } from "react-dnd";
import { IFilm } from "../../models";
import "../../styles/_sessionGrid.scss";

interface FilmCardProps {
  film: IFilm;
  onDeleteFilm: (filmId: number) => void;
}

const colors = [
  "#85FFD3",
  "#CAFF85",
  "#85FF89",
  "#85E2FF",
  "#8599FF",
  "#85E2FF",
];

export const FilmCard: React.FC<FilmCardProps> = ({ film, onDeleteFilm }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "film",
    item: { filmId: film.id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const colorIndex = Math.floor(film.id / 5) % colors.length;
  const backgroundColor = colors[colorIndex];

  return (
    <div
      className="film-card"
      ref={drag}
      style={{ opacity: isDragging ? 0.5 : 1, backgroundColor }}
    >
      <img
        src={film.film_poster}
        alt={film.film_name}
        className="film-card__poster"
      />
      <div className="film-card__details">
        <h3>{film.film_name}</h3>
        <p>{film.film_duration} минут</p>
        <div
          className="film-card__delete-button"
          onClick={() => onDeleteFilm(film.id)}
        ></div>
      </div>
    </div>
  );
};
