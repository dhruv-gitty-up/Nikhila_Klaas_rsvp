"use client";

import { useState } from "react";
import { CopyTemplateButton } from "@/components/copy-template-button";
import { buildBookingMailto, buildBookingTemplate, MIN_CHECK_IN } from "@/lib/booking";

export function BookingEmailComposer() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const [name, setName] = useState("");
  const template = buildBookingTemplate({ checkIn, checkOut, guests, name });
  const earliestCheckout = checkIn > MIN_CHECK_IN ? checkIn : MIN_CHECK_IN;

  function changeCheckIn(value: string) {
    setCheckIn(value);
    if (checkOut && checkOut < value) setCheckOut("");
  }

  return (
    <div className="booking-template">
      <h3>Booking email template</h3>
      <div className="booking-fields">
        <label>
          <span>Check-in date</span>
          <input type="date" min={MIN_CHECK_IN} value={checkIn} onChange={(event) => changeCheckIn(event.target.value)} />
        </label>
        <label>
          <span>Check-out date</span>
          <input type="date" min={earliestCheckout} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} />
        </label>
        <label>
          <span>Number of guests</span>
          <select value={guests} onChange={(event) => setGuests(event.target.value)}>
            <option value="">Select guest count</option>
            {[1, 2, 3, 4, 5, 6].map((count) => <option key={count} value={count}>{count}</option>)}
          </select>
        </label>
        <label>
          <span>Your Name (optional)</span>
          <input type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
        </label>
      </div>
      <p className="template-text">{template}</p>
      <div className="booking-actions">
        <CopyTemplateButton template={template} />
        <a className="booking-button booking-button-secondary" href={buildBookingMailto(template)}>Open in Email App</a>
      </div>
    </div>
  );
}
