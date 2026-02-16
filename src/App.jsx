import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import './App.css'
import 'leaflet/dist/leaflet.css'
import { Icon } from 'leaflet'

const customIcon2 = new Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/128/8145/8145721.png",
  iconSize: [38 , 38],
})

const customIcon = new Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
  iconSize: [38 , 38],
});

function App() {
  const markers = [
    {
      geoCode: [28.6139, 77.2090],
      popUp: "hi 1"
    },
  ];

  const hospMarkers = [
    {
      geoCode: [28.7041, 77.1025],
      popUp: "hi 2"
    },
    {
      geoCode: [28.5355, 77.3910],
      popUp: "hi 3"
    }
  ]
  return (
    <>
      <MapContainer center={[28.6139, 77.2090]} zoom={13}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {
          markers.map((m, idx) => (
            <Marker key={`m-${idx}`} position={m.geoCode} icon={customIcon}>
              <Popup>{m.popUp}</Popup>
            </Marker>
          ))
        }
        {
          hospMarkers.map((m , idx) => (
            <Marker key={`h-${idx}`} position={m.geoCode} icon={customIcon2}>
              <Popup>{m.popUp}</Popup>
            </Marker>
          ))
        }
      </MapContainer>
    </>
  )
}

export default App
