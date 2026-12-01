
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import { listings } from "@/lib/mock-data";

export default function BangaloreMap() {
  const bangaloreListings = listings.filter(
    (listing) =>
      listing.status === "approved" &&
      listing.latitude != null &&
      listing.longitude != null
  );

  return (
    <MapContainer
      center={[12.9716, 77.5946]}
      zoom={12}
      scrollWheelZoom={true}
      style={{ height: "500px", width: "100%" }}
    >
      {/* Esri World Street Map */}
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        attribution="Tiles &copy; Esri — Sources: Esri, HERE, Garmin, USGS, and OpenStreetMap contributors"
        maxZoom={19}
      />

      {/* Listing Markers */}
      {bangaloreListings.map((listing) => (
        <CircleMarker
          key={listing.id}
          center={[
            listing.latitude!,
            listing.longitude!,
          ]}
          radius={10}
          pathOptions={{
            color: "#ffffff",
            fillColor:
              listing.category === "Homestay"
                ? "#16a34a"
                : listing.category === "Local Guides"
                ? "#2563eb"
                : "#ea580c",
            fillOpacity: 0.9,
            weight: 2,
          }}
        >
          <Popup>
            <div style={{ width: "190px" }}>
              <img
                src={listing.images[0]}
                alt={listing.title}
                style={{
                  width: "100%",
                  height: "100px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />

              <h3 style={{ fontWeight: "bold", marginTop: "8px" }}>
                {listing.title}
              </h3>

              <p>{listing.area}</p>

              <p>
                ₹{listing.price} / {listing.unit}
              </p>

              <p>
                ⭐ {listing.rating} ({listing.reviewsCount} reviews)
              </p>

              <p>{listing.category}</p>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
