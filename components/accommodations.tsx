import { BookingEmailComposer } from "@/components/booking-email-composer";
import { HOTEL_BOOKING_EMAILS } from "@/lib/booking";
import { Ornament } from "@/components/ornaments";

const hotels = [
  { name: "Grand Bay", rate: "₹8,000 + 18% Tax", distance: "500 meters", phone: "9994637373" },
  { name: "Grand Continent", rate: "Rate on request", distance: "3.2 km", phone: "8925982652" },
  { name: "Four Points Confluence", rate: "₹9,500 + 18% Tax", distance: "4 km", phone: "9566434968" },
];

function PhoneLink({ phone }: { phone: string }) {
  return <a href={`tel:+91${phone}`}>+91 {phone}</a>;
}

function NearbyHotels() {
  return (
    <section className="nearby-hotels" aria-labelledby="nearby-hotels-title">
      <h3 id="nearby-hotels-title">Other Nearby Hotels</h3>
      <table className="hotel-table" aria-labelledby="nearby-hotels-title">
        <thead>
          <tr>
            <th scope="col">Hotel</th>
            <th scope="col">Room rate</th>
            <th scope="col">Distance</th>
            <th scope="col">Phone</th>
          </tr>
        </thead>
        <tbody>
          {hotels.map(({ name, rate, distance, phone }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{rate}</td>
              <td>{distance}</td>
              <td><PhoneLink phone={phone} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="hotel-cards">
        {hotels.map(({ name, rate, distance, phone }) => (
          <article key={name}>
            <h4>{name}</h4>
            <dl>
              <div><dt>Room rate</dt><dd>{rate}</dd></div>
              <div><dt>Distance</dt><dd>{distance}</dd></div>
              <div><dt>Phone</dt><dd><PhoneLink phone={phone} /></dd></div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Accommodations() {
  return (
    <section id="accommodations" className="accommodations-section" aria-labelledby="accommodations-title">
      <Ornament short />
      <h2 id="accommodations-title">Accommodation at Radisson Blu Temple Bay</h2>
      <div className="booking-copy">
        <p>We have arranged a special room rate for our wedding guests at Radisson Blu Resort Temple Bay, approximately €220 per night per room (2 guests).</p>
        <p>If you would like to stay at the hotel, please email {HOTEL_BOOKING_EMAILS.map((email, index) => (
          <span key={email}>{index > 0 && " and "}<a href={`mailto:${email}`}>{email}</a></span>
        ))}, mentioning that you are attending Nikhila &amp; Klaas&apos;s wedding and indicating your preferred check-in and check-out dates.</p>
        <p>The hotel will then provide you with a personalised booking link to secure your room at the special rate.</p>
      </div>
      <BookingEmailComposer />
      <NearbyHotels />
      <section className="venue-card" aria-labelledby="venue-title">
        <h3 id="venue-title">Wedding Venue &amp; Location</h3>
        <p>Radisson Blu Resort Temple Bay, Mamallapuram (near Chennai, India).</p>
        <iframe
          className="venue-map"
          title="Map of Radisson Blu Resort Temple Bay, Mamallapuram"
          src="https://maps.google.com/maps?q=Radisson+Blu+Resort+Temple+Bay+Mamallapuram&t=&z=14&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          className="booking-button"
          href="https://www.google.com/maps/search/?api=1&query=Radisson+Blu+Resort+Temple+Bay+Mamallapuram"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
        </a>
      </section>
    </section>
  );
}
