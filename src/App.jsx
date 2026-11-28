import { useState } from 'react';
import Room from './components/room/Room';
import Summary from './components/summary/summary';
import './App.css'

const INITIAL_ROOMS = [
  { id: 'kitchen', name: 'Cocina', isOn: false },
  { id: 'living', name: 'Salón', isOn: true },
  { id: 'bedroom', name: 'Dormitorio', isOn: false },
  { id: 'bathroom', name: 'Baño', isOn: true },
];

function App() {
  const [rooms, setRooms] = useState(INITIAL_ROOMS)

  const lightsOn = rooms.filter(room => room.isOn).length

  const handleToggle = (id) => {
    const newRooms = rooms.map(room => {
      if (room.id === id) {
        return {...room, isOn: !room.isOn}
      }

      return room
    })

    setRooms(newRooms)
  }

  const handleTurnOffAll = () => {
    const newRooms = rooms.map(room => {
      return { ...room, isOn: false}
    })

    setRooms(newRooms)
  }

  return (
    <div className="App">
      <h1>Mi casa</h1>

      <Summary lightsOn={lightsOn} onTurnOffAll={handleTurnOffAll}  />

      <div className="rooms">
        {rooms.map((room) => (
          <Room key={room.id} room={room} onToggle={handleToggle} />
        ))}
      </div>
    </div>
  )
}

export default App
