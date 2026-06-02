import { createClient } from "https://esm.sh/@supabase/supabase-js";

const supabase = createClient(
  "https://fjxovelqpjokecgqfczc.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqeG92ZWxxcGpva2VjZ3FmY3pjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5Njk4NzYsImV4cCI6MjA5NTU0NTg3Nn0.9iuPeSeXcGb2jsyfLTJxonYmlg0u_HZIvZpj5EGoxFY"
);

const bookingId = "lakeside-motel-warefront";

// BOOKING INFO
const { data: booking, error: errorBooking } = await supabase
  .from("checkout_booking")
  .select("*")
  .eq("id", bookingId)
  .single();

if (errorBooking) {
  console.error("Error cargando booking:", errorBooking);
} else {
  document.getElementById("roomLabel").textContent = booking.room_label;
  document.getElementById("roomSummary").textContent = booking.room_summary;
  document.getElementById("hotelName").textContent = booking.hotel_name;
  document.getElementById("hotelRating").textContent = `${booking.rating} (${booking.reviews_count} Reviews)`;
  document.getElementById("hotelPolicy").textContent = booking.policy;
  document.getElementById("checkIn").textContent = booking.check_in;
  document.getElementById("checkOut").textContent = booking.check_out;
  document.getElementById("stayNights").textContent = `${booking.stay_nights} night stay`;
}

// PRICE ITEMS
const { data: priceItems, error: errorPrice } = await supabase
  .from("checkout_price_items")
  .select("*")
  .eq("booking_id", bookingId);

if (errorPrice) {
  console.error("Error cargando precios:", errorPrice);
} else {
  const contenedorPrecios = document.getElementById("priceItems");

  for (const item of priceItems.filter(i => !i.is_total)) {
    contenedorPrecios.innerHTML += `
      <div class="precio-fila">
        <span>${item.description}</span>
        <span>${item.currency} ${item.amount}</span>
      </div>
    `;
  }

  const total = priceItems.find(i => i.is_total);
  if (total) {
    document.getElementById("totalPrice").textContent = 
      `${total.currency}${total.amount}`;
  }
}

// POLICY ITEMS
const { data: policies, error: errorPolicies } = await supabase
  .from("checkout_policy_items")
  .select("*")
  .eq("booking_id", bookingId);

if (errorPolicies) {
  console.error("Error cargando políticas:", errorPolicies);
} else {
  const policyList = document.getElementById("policyList");

  for (const policy of policies) {
    policyList.innerHTML += `<li>${policy.text}</li>`;
  }
}