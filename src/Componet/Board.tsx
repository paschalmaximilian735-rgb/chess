import { getCharacter } from "../helper";
import Files from "./bits/Files";
import Ranks from "./bits/Ranks";

const Board = () => {
  const getClassName = (i: number, j: number) =>
    (i + j) % 2 === 0 ? "bg-[#769656]" : "bg-[#eeeed2]";

  const ranks = Array.from({ length: 8 }, (_, i) => 8 - i);
  const files = Array.from({ length: 8 }, (_, i) => getCharacter(i));

  return (
    <div className="inline-block">
      {/* Ranks + Board */}
      <div className="flex">
        {/* Ranks column */}
        <Ranks ranks={ranks} />

        {/* Chessboard */}
        <div className="grid grid-cols-8 grid-rows-8">
          {ranks.map((rank, i) =>
            files.map((file, j) => (
              <div
                key={`${file}-${rank}`}
                className={`${getClassName(i, j)} w-16 h-16 border border-gray-400`}
              />
            ))
          )}
        </div>
      </div>

      {/* Files row */}
      <Files files={files} />
    </div>
  );
};

export default Board;
