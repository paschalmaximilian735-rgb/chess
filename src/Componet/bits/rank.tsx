interface RanksProps {
  ranks: string[];
}

const Ranks = ({ ranks }: RanksProps) => {
  return (
    <div
      className="grid items-center text-center"
      style={{ gridTemplateRows: "repeat(8, var(--tile-size))" }}
    >
      {ranks.map((rank: string) => (
        <span key={rank}>{rank}</span>
      ))}
    </div>
  );
};
