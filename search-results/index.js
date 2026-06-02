import { createClient } from "https://esm.sh/@supabase/supabase-js";

const supabase = createClient(
  "https://fjxovelqpjokecgqfczc.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqeG92ZWxxcGpva2VjZ3FmY3pjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5Njk4NzYsImV4cCI6MjA5NTU0NTg3Nn0.9iuPeSeXcGb2jsyfLTJxonYmlg0u_HZIvZpj5EGoxFY"
);

const { data: results, error } = await supabase
  .from("search_results")
  .select("*");

if (error) {
  console.error("Error cargando resultados:", error);
} else {
  document.getElementById("total-results").textContent = 
    `${results.length} search results found`;

  const contenedorHoteles = document.getElementById("resultados-hoteles");

  for (const hotel of results) {
    contenedorHoteles.innerHTML += `
      <div class="tarjeta-hotel">
        <img src="${hotel.imatge_url}" alt="${hotel.name}" class="imagen-hotel">
        
        <div class="info-hotel">
          <h2>${hotel.name}</h2>
          
          ${hotel.badge ? `<span class="etiqueta-promocion naranja">${hotel.badge}</span>` : ""}
          
          <div class="estrellas">
            ⭐⭐⭐⭐⭐ ${hotel.rating} (${hotel.reviews_count} Reviews)
          </div>
          
          <p class="subtitulo-hotel">Live a little and celebrate with champagne</p>
          <p class="descripcion-hotel">${hotel.description}</p>
          
          <button class="boton-azul">See availability</button>
        </div>

        <div class="precio-hotel">
          ${hotel.old_price ? `<span class="precio-anterior">${hotel.old_price}</span>` : ""}
          <span class="precio">${hotel.price_per_night}</span>
          <span class="texto-habitacion">1 room 2 days</span>
          <span class="nota-precio">Includes taxes and fees</span>
        </div>
      </div>
    `;
  }
}