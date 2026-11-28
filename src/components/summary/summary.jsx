function Summary({ lightsOn, onTurnOffAll }) {
  return (
    <div className="Summary">
      <span>💡 Luces encendidas: {lightsOn}</span>
      <button onClick={onTurnOffAll} disabled={lightsOn === 0}>
        Apagar todo
      </button>
    </div>
  )
}

export default Summary