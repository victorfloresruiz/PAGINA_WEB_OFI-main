import { createClient } from "https://esm.sh/@supabase/supabase-js";

const supabase = createClient(
  "https://fjxovelqpjokecgqfczc.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqeG92ZWxxcGpva2VjZ3FmY3pjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5Njk4NzYsImV4cCI6MjA5NTU0NTg3Nn0.9iuPeSeXcGb2jsyfLTJxonYmlg0u_HZIvZpj5EGoxFY"
);

const hotelId = "lakeside-motel-warefront";

// HOTEL INFO
const { data: hotel } = await supabase
  .from("hotels_detail")
  .select("*")
  .eq("id", hotelId)
  .single();

const headerInfo = document.getElementById("hotel-header-info");
headerInfo.innerHTML = `
  <div class="propiedad-header">
    <h1 class="titulo-propiedad">${hotel.name}</h1>
    <div class="valoracion-propiedad">
      <span class="estrellas">⭐⭐⭐⭐</span>
      <span class="texto-valoracion">${hotel.rating} (${hotel.reviews_count} Reviews)</span>
    </div>
    <div class="ubicacion-propiedad">
      <span class="icono-ubicacion"><img src="/product-detail/imagenes/location.png"></span>
      <span>${hotel.address}</span>
    </div>
  </div>
`;

const overview = document.getElementById("hotel-overview");
overview.innerHTML += `<p class="texto-resumen">${hotel.overview_text}</p>`;

// FACILITIES
const { data: facilities } = await supabase
  .from("hotels_facilities")
  .select("*")
  .eq("hotel_id", hotelId);

const contenedorServicios = document.getElementById("contenedor-servicios");
for (const servicio of facilities) {
  contenedorServicios.innerHTML += `
    <div class="item-servicio">
      <span class="icono-filtro"><img src="/product-detail/imagenes/${servicio.id}.png"></span>
      <span>${servicio.label}</span>
    </div>
  `;
}

// EXPLORE AREA
const { data: lugares } = await supabase
  .from("hotels_explore_area")
  .select("*")
  .eq("hotel_id", hotelId);

const contenedorLugares = document.getElementById("contenedor-lugares");
for (const lugar of lugares) {
  contenedorLugares.innerHTML += `
    <li class="item-lugar">
      <span class="icono-filtro"><img src="/product-detail/imagenes/location2.png"></span>
      <span class="nombre-lugar">${lugar.name}</span>
      <span class="distancia-lugar">${lugar.distance}</span>
    </li>
  `;
}

// ROOMS
const { data: rooms } = await supabase
  .from("hotels_rooms")
  .select("*")
  .eq("hotel_id", hotelId);

const contenedorHabitaciones = document.getElementById("contenedor-habitaciones");
for (const hab of rooms) {
  contenedorHabitaciones.innerHTML += `
    <div class="tarjeta-habitacion">
      <img src="${hab.imatge_url}" class="imagen-habitacion">
      <div class="detalles-habitacion">
        <h3 class="titulo-habitacion">${hab.name}</h3>
        <div class="info-habitacion">
          <span class="item-info-hab"><i class="fa-solid fa-tag"></i> ${hab.currency}${hab.price} / night</span>
          <span class="item-info-hab"><i class="fa-solid fa-bed"></i> Sleeps ${hab.sleeps}</span>
        </div>
        <div class="info-habitacion">
          <span class="item-info-hab"><i class="fa-solid fa-thumbs-up"></i> ${hab.beds}</span>
        </div>
        <button class="boton-reservar boton-reservar-azul">Reserve suite</button>
      </div>
    </div>
  `;
}