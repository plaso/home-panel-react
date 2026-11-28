import './room.css'


function Room({ room, onToggle }) {
  const { id, name, isOn } = room

  return (
    <div className={`Room ${isOn ? 'on' : ''}`}>
      <div className="room-icon">
        {isOn ? '💡' : '🌑'}
      </div>
      <h3>{name}</h3>
      <button onClick={() => onToggle(id)}>
        {isOn ? 'Apagar' : 'Encender'}
      </button>
    </div>
  )
}

export default Room