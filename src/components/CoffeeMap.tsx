import L from 'leaflet'
import { MapPin } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { useFormat } from '../hooks/useFormat'
import type { CafeWithDistance, Coordinates } from '../types/cafe'

const cafeIcon = L.divIcon({ className: '', html: '<div style="width:34px;height:34px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#4f352d;border:3px solid white;box-shadow:0 5px 15px #0004"><span style="display:grid;height:100%;place-items:center;transform:rotate(45deg);color:white;font-size:15px">☕</span></div>', iconSize: [34, 34], iconAnchor: [17, 34] })
const userIcon = L.divIcon({ className: '', html: '<div style="width:20px;height:20px;border-radius:999px;background:#2563eb;border:4px solid white;box-shadow:0 0 0 5px #2563eb33"></div>', iconSize: [20, 20], iconAnchor: [10, 10] })
const selectedIcon = L.divIcon({ className: '', html: '<div style="width:24px;height:24px;border-radius:999px;background:#dc2626;border:4px solid white;box-shadow:0 0 0 5px #dc262633"></div>', iconSize: [24, 24], iconAnchor: [12, 12] })

function LocationPicker({ onSelect }: { onSelect: (coordinates: Coordinates) => void }) {
  useMapEvents({ click: (event) => onSelect({ latitude: event.latlng.lat, longitude: event.latlng.lng }) })
  return null
}

function MapFocus({ cafes, selectedId, userLocation }: { cafes: CafeWithDistance[]; selectedId?: string; userLocation?: Coordinates }) {
  const map = useMap()
  useEffect(() => {
    const selected = cafes.find((cafe) => cafe.id === selectedId)
    if (selected) map.flyTo([selected.latitude, selected.longitude], 15, { duration: 0.7 })
  }, [cafes, selectedId, map])
  useEffect(() => {
    if (selectedId || cafes.length < 2) return
    map.fitBounds(cafes.map((cafe): [number, number] => [cafe.latitude, cafe.longitude]), { padding: [40, 40], maxZoom: 14 })
  }, [cafes, selectedId, map])
  useEffect(() => {
    if (cafes.length === 0 && userLocation) map.setView([userLocation.latitude, userLocation.longitude], 12)
  }, [cafes.length, userLocation, map])
  return null
}

function SelectedLocationFocus({ location }: { location?: Coordinates }) {
  const map = useMap()
  useEffect(() => { if (location) map.setView([location.latitude, location.longitude], map.getZoom()) }, [location, map])
  return null
}

export default function CoffeeMap({ cafes, userLocation, selectedId, selectedLocation, onLocationSelect, className = '' }: { cafes: CafeWithDistance[]; userLocation?: Coordinates; selectedId?: string; selectedLocation?: Coordinates; onLocationSelect?: (coordinates: Coordinates) => void; className?: string }) {
  const { t } = useTranslation()
  const format = useFormat()
  const first = cafes[0]
  const center: [number, number] = selectedLocation ? [selectedLocation.latitude, selectedLocation.longitude] : first ? [first.latitude, first.longitude] : userLocation ? [userLocation.latitude, userLocation.longitude] : [20, 0]
  return (
    <div className={`relative isolate overflow-hidden rounded-[1.5rem] border border-coffee-200 bg-coffee-100 ${className}`}>
      <MapContainer center={center} zoom={12} scrollWheelZoom className="h-full min-h-[420px] w-full" aria-label={t('map.label')}>
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <MapFocus cafes={cafes} selectedId={selectedId} userLocation={userLocation} />
        <SelectedLocationFocus location={selectedLocation} />
        {onLocationSelect && <LocationPicker onSelect={onLocationSelect} />}
        {cafes.map((cafe) => <Marker key={cafe.id} position={[cafe.latitude, cafe.longitude]} icon={cafeIcon} title={cafe.name}><Popup><strong>{cafe.name}</strong><br /><span>{cafe.district}, {format.city(cafe.cityId)}</span><br /><Link to={`/cafes/${cafe.id}`} className="font-bold text-coffee-700">{t('common.viewDetails')}</Link></Popup></Marker>)}
        {userLocation && <Marker position={[userLocation.latitude, userLocation.longitude]} icon={userIcon} title={t('map.you')}><Popup>{t('map.you')}</Popup></Marker>}
        {selectedLocation && <Marker position={[selectedLocation.latitude, selectedLocation.longitude]} icon={selectedIcon} title={t('map.picked')}><Popup>{t('map.picked')}</Popup></Marker>}
      </MapContainer>
      <div className="pointer-events-none absolute right-3 top-3 z-[500] flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-xs font-bold text-coffee-800 shadow-md"><MapPin className="h-4 w-4" />{onLocationSelect ? t('map.pickNote') : t('map.sampleNote')}</div>
    </div>
  )
}
