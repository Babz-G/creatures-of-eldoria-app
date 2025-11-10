import CreatureCard from "./CreatureCard";

function CreatureList({ creatures }) {
  return (
    <div className="cards-wrapper">
      {creatures.map((creature) => (
        <CreatureCard key={creature.id} creature={creature} />
      ))}
    </div>
  );
}

export default CreatureList;
