import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";

const source = readFileSync(new URL("../lib/booking.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { buildBookingMailto, buildBookingTemplate } = await import(
  `data:text/javascript,${encodeURIComponent(outputText)}`
);

const empty = { checkIn: "", checkOut: "", guests: "", name: "" };

test("booking template retains placeholders for fields the guest leaves blank", () => {
  const template = buildBookingTemplate(empty);
  assert.ok(template.includes("from [check-in date] to [check-out date] for [number of guests] guests."));
  assert.ok(template.endsWith("Kind regards,\n[Your name]"));

  const partial = buildBookingTemplate({ ...empty, checkIn: "2027-03-31", guests: "1" });
  assert.ok(partial.includes("from 31 March 2027 to [check-out date] for 1 guest."));
  assert.ok(partial.endsWith("[Your name]"));
});

test("booking email preserves both recipients and the exact personalised template", () => {
  const name = "Léa & André + family";
  const template = buildBookingTemplate({ checkIn: "2027-03-31", checkOut: "2027-04-02", guests: "6", name });
  assert.ok(template.includes("from 31 March 2027 to 2 April 2027 for 6 guests."));
  assert.ok(template.endsWith(`Kind regards,\n${name}`));

  const email = new URL(buildBookingMailto(template));
  assert.equal(email.protocol, "mailto:");
  assert.equal(email.pathname, "asaph@rdtemplebay.com,reservations.manager@rdtemplebay.com");
  assert.equal(email.searchParams.get("subject"), "Booking Request: Nikhila & Klaas Wedding (1 April 2027)");
  assert.equal(email.searchParams.get("body"), template);
});

test("booking template omits dates outside the allowed stay window", () => {
  const earlierCheckout = buildBookingTemplate({ ...empty, checkIn: "2027-03-31", checkOut: "2027-03-30" });
  assert.ok(earlierCheckout.includes("from 31 March 2027 to [check-out date]"));

  const tooEarly = buildBookingTemplate({ ...empty, checkIn: "2027-02-26", checkOut: "2027-02-28" });
  assert.ok(tooEarly.includes("from [check-in date] to [check-out date]"));
});
