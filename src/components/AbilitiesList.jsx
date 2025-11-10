function AbilitiesList({ abilities }) {
  return (
    <div>
      <h4>Abilities:</h4>
      <ul>
        {abilities.map((ability) => (
          <li key={ability}>{ability}</li>
        ))}
      </ul>
    </div>
  );
}

export default AbilitiesList;
