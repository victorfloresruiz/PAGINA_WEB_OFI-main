import { createClient } from "https://esm.sh/@supabase/supabase-js";

const supabase = createClient(
  "https://fjxovelqpjokecgqfczc.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqeG92ZWxxcGpva2VjZ3FmY3pjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5Njk4NzYsImV4cCI6MjA5NTU0NTg3Nn0.9iuPeSeXcGb2jsyfLTJxonYmlg0u_HZIvZpj5EGoxFY"
);

// MY TRIPS
const { data: trips, error: errorTrips } = await supabase
  .from("my_trips")
  .select("*");

if (errorTrips) {
  console.error("Error cargando trips:", errorTrips);
} else {
  const contenedorViajes = document.getElementById("contenedor-viajes");

  for (const viaje of trips) {
    contenedorViajes.innerHTML += `
      <div class="tarjeta">
        <div class="imagen-viaje">
          <img src="/mytrips/imagenes/trips-arriba.png" alt="${viaje.hotel_name}">
        </div>
        <div class="detalles">
          <h3 class="nombre-hotel">${viaje.hotel_name}</h3>
          <div class="valoracion">
            <span class="estrellas">&#9733;&#9733;&#9733;&#9733;&#9734;</span>
            <span class="resenas">${viaje.rating} (${viaje.reviews_count} Reviews)</span>
          </div>
          <p class="politica-reembolso">${viaje.policy}</p>
          <p class="info-entrada">Check in: ${viaje.check_in}</p>
          <p class="info-entrada">Check out: ${viaje.check_out}</p>
          <p class="duracion-estancia">${viaje.stay_nights} night stay</p>
        </div>
        <div class="precio-viaje">
          <p class="info-habitacion">${viaje.rooms} room ${viaje.stay_nights} days</p>
          <div class="contenedor-precio">
            <span class="precio-anterior">${viaje.currency}${viaje.old_price}</span>
            <span class="precio-nuevo">${viaje.currency}${viaje.price}</span>
          </div>
          <p class="info-impuestos">Includes taxes and fees</p>
          <a href="#" class="boton-ver-detalles">View trip details</a>
        </div>
      </div>
    `;
  }
}

// SUGGESTED DESTINATIONS
const { data: suggested, error: errorSuggested } = await supabase
  .from("my_trips_suggested")
  .select("*");

if (errorSuggested) {
  console.error("Error cargando sugerencias:", errorSuggested);
} else {
  const contenedorHistorial = document.getElementById("contenedor-historial");

  for (const destino of suggested) {
    contenedorHistorial.innerHTML += `
      <div class="tarjeta-destino">
        <div class="imagen-destino">
          <img src="${destino.imatge_url}" alt="${destino.nom}">
        </div>
        <h3 class="nombre-destino">${destino.nom}</h3>
        <p class="cantidad-propiedades">${destino.propietats_count} properties</p>
      </div>
    `;
  }
}