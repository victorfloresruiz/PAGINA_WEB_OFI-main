import { createClient } from "https://esm.sh/@supabase/supabase-js";

const supabase = createClient(
  "https://fjxovelqpjokecgqfczc.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqeG92ZWxxcGpva2VjZ3FmY3pjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5Njk4NzYsImV4cCI6MjA5NTU0NTg3Nn0.9iuPeSeXcGb2jsyfLTJxonYmlg0u_HZIvZpj5EGoxFY"
);

// DESTINOS
const { data: destinacionsDestacades, error: errorDestinos } = await supabase
  .from("destinos_destacats")
  .select("*");

if (errorDestinos) {
  console.error("Error cargando destinos:", errorDestinos);
} else {
  const contenedorDestinos = document.getElementById("destinos");

  for (const destino of destinacionsDestacades) {
    contenedorDestinos.innerHTML += `
      <li>
        <img src="${destino.imatge_url}" alt="${destino.nom}">
        <h1>${destino.nom}</h1>
        <h2>${destino.propietats_count} properties</h2>
      </li>
    `;
  }
}

// OFERTAS
const { data: ofertes, error: errorOfertes } = await supabase
  .from("ofertes")
  .select("*");

if (errorOfertes) {
  console.error("Error cargando ofertas:", errorOfertes);
} else {
  const contenedorOfertes = document.getElementById("ofertes");

  for (const oferta of ofertes) {
    contenedorOfertes.innerHTML += `
      <li>
        <img src="${oferta.imatge_url}" alt="${oferta.titol}">
        <h1>${oferta.titol}</h1>
        <h2>${oferta.descripcio}</h2>
      </li>
    `;
  }
}

// HOTELES
const { data: hotelsPopulars, error: errorHotels } = await supabase
  .from("hotels_populars")
  .select("*");

if (errorHotels) {
  console.error("Error cargando hoteles:", errorHotels);
} else {
  const contenedorHoteles = document.getElementById("hoteles");

  for (const hotel of hotelsPopulars) {
    contenedorHoteles.innerHTML += `
      <li>
        <img src="${hotel.imatge_url}" alt="${hotel.nom}">
        <h1>${hotel.nom}</h1>
        <h2>${hotel.propietats_count} properties</h2>
      </li>
    `;
  }
}