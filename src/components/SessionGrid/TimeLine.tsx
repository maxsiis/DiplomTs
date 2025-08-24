import React, { useState } from "react";
import { useDrop } from "react-dnd";
import { IHall, ISeance, IFilm } from "../../models";
import { SeanceItem } from "./SeanceItem";
import "../../styles/_sessionGrid.scss";

const colors = [
  "#85FFD3",
  "#CAFF85",
  "#85FF89",
  "#85E2FF",
  "#8599FF",
  "#85E2FF",
];

interface TimeLineProps {
  hall: IHall;
  seances: ISeance[];
  films: IFilm[];
  setModalData: (data: {
    action: "delete";
    seanceId?: number;
    filmName?: string;
  }) => void;
  setIsModalOpen: (isOpen: boolean) => void;
}

export const TimeLine: React.FC<TimeLineProps> = ({
  hall,
  seances,
  films,
  setModalData,
  setIsModalOpen,
}) => {

  const [isDragging, setIsDragging] = useState(false);

  const [, drop] = useDrop(() => ({
    accept: ["film"],
    drop: (item: { filmId?: number; seanceId?: number; filmName: string }) => {
      if (item.filmId) {
        return { hallId: hall.id };
      }
    },
  }));

  const [{ isOverTrash }, trashDrop] = useDrop(() => ({
    accept: "seance",
    drop: (item: { seanceId: number; filmName: string }) => {
      console.log(item)
      setModalData({
        action: "delete",
        seanceId: item.seanceId,
        filmName: item.filmName,
      });
      setIsModalOpen(true);
    },
    collect: (monitor) => ({
      isOverTrash: monitor.isOver(),
    }),
  }));

  const sortedSeances = [...seances].sort((a, b) => {
    const [aHours, aMinutes] = a.seance_time.split(":").map(Number);
    const [bHours, bMinutes] = b.seance_time.split(":").map(Number);
    return aHours * 60 + aMinutes - (bHours * 60 + bMinutes);
  });

  return (
    <div className="timeline" ref={drop}>
       {isDragging && (
        <div
          className={`timeline__trash ${isOverTrash ? "highlight" : ""}`}
          ref={trashDrop}
        ></div>
      )}
      <h2 className="timeline__hall-name">{hall.hall_name}</h2>
      <div className="timeline__container">
        {sortedSeances.map((seance) => {
          const film = films.find((film) => film.id === seance.seance_filmid);
          const startTime = seance.seance_time.split(":").map(Number);
          const leftPosition =
            ((startTime[0] * 60 + startTime[1]) / 1440) * 100;
          const colorIndex = film ? Math.floor(film.id / 5) % colors.length : 0;
          const duration = film?.film_duration || 0;
          const width = (duration / 1440) * 100;
          const backgroundColor = colors[colorIndex];
          return (
            <SeanceItem
              key={seance.id}
              seance={seance}
              film={film}
              backgroundColor={backgroundColor}
              leftPosition={leftPosition}
              width={width}
              setIsDragging={setIsDragging}
            />
          );
        })}
      </div>
    </div>
  );
};
