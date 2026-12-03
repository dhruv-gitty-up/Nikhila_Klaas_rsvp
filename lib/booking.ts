export const HOTEL_BOOKING_EMAILS = [
  "asaph@rdtemplebay.com",
  "reservations.manager@rdtemplebay.com",
];
export const MIN_CHECK_IN = "2027-03-01";

type BookingDetails = {
  checkIn: string;
  checkOut: string;
  guests: string;
  name: string;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatBookingDate(value: string, minimum: string, placeholder: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < minimum) return placeholder;

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || !date.toISOString().startsWith(value)) return placeholder;
  return dateFormat.format(date);
}

export function buildBookingTemplate({ checkIn, checkOut, guests, name }: BookingDetails) {
  const arrival = formatBookingDate(checkIn, MIN_CHECK_IN, "[check-in date]");
  const earliestCheckout = arrival === "[check-in date]" ? MIN_CHECK_IN : checkIn;
  const departure = formatBookingDate(checkOut, earliestCheckout, "[check-out date]");
  const guestCount = /^[1-6]$/.test(guests) ? guests : "[number of guests]";

  return `Dear Radisson Blu Team,

We will be attending Nikhila and Klaas's wedding on 1 April 2027 and would like to book a room at the special wedding rate.
Our preferred stay is from ${arrival} to ${departure} for ${guestCount} ${guestCount === "1" ? "guest" : "guests"}.
Could you please share the personalised booking link?

Kind regards,
${name.trim() || "[Your name]"}`;
}

export function buildBookingMailto(template: string) {
  const subject = "Booking Request: Nikhila & Klaas Wedding (1 April 2027)";
  return `mailto:${HOTEL_BOOKING_EMAILS.join(",")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(template)}`;
}
