import AbilitiesList from "./AbilitiesList";

function CreatureCard({ creature }) {
  return (
    <div className="card-container">
      <h3>{creature.name}</h3>
      <p>
        <strong>Habitat:</strong> {creature.habitat}
      </p>
      <p>{creature.description}</p>
      <AbilitiesList abilities={creature.abilities} />
    </div>
  );
}

export default CreatureCard;
