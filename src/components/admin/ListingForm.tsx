"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveListing, type SaveState } from "@/app/admin/(panel)/listing-actions";
import ThemedSelect from "@/components/ThemedSelect";
import FormSection from "./FormSection";

type Kind = "stay" | "ride" | "tour";

const box =
  "w-full border border-line bg-transparent px-3 py-2.5 text-sm focus:border-accent focus:outline-none";
const lab = "mb-1.5 block text-xs tracking-widest text-muted";

type FieldProps = { name: string; label: string; hint?: string; wide?: boolean; defaultValue?: string };

function Text(
  p: FieldProps & { type?: string; required?: boolean; min?: number; max?: number; step?: string; placeholder?: string }
) {
  return (
    <div className={p.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={p.name} className={lab}>{p.label}</label>
      <input
        id={p.name} name={p.name} type={p.type ?? "text"} required={p.required}
        defaultValue={p.defaultValue} min={p.min} max={p.max} step={p.step}
        placeholder={p.placeholder} className={box}
      />
      {p.hint && <p className="mt-1 text-xs text-muted">{p.hint}</p>}
    </div>
  );
}

function Area(p: FieldProps & { rows?: number; placeholder?: string }) {
  return (
    <div className={p.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={p.name} className={lab}>{p.label}</label>
      <textarea
        id={p.name} name={p.name} rows={p.rows ?? 4} defaultValue={p.defaultValue}
        placeholder={p.placeholder} className={box}
      />
      {p.hint && <p className="mt-1 text-xs text-muted">{p.hint}</p>}
    </div>
  );
}

function Pick(p: FieldProps & { options: [string, string][] }) {
  return (
    <div className={p.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={p.name} className={lab}>{p.label}</label>
      <ThemedSelect id={p.name} name={p.name} defaultValue={p.defaultValue} options={p.options} className={box} />
      {p.hint && <p className="mt-1 text-xs text-muted">{p.hint}</p>}
    </div>
  );
}

function Check({ name, label, hint, checked }: { name: string; label: string; hint?: string; checked: boolean }) {
  return (
    <div className="sm:col-span-2">
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" name={name} defaultChecked={checked} className="h-4 w-4 accent-[var(--accent)]" />
        {label}
      </label>
      {hint && <p className="mt-1 pl-7 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function Section({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <FormSection title={title} openOnPhone={open}>
      {children}
    </FormSection>
  );
}

export default function ListingForm({
  kind,
  initial,
  locations,
}: {
  kind: Kind;
  initial?: Record<string, unknown>;
  locations: { id: string; name: string }[];
}) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveListing, {});
  const editing = !!initial?.id;
  const val = (k: string, def = "") => (initial && k in initial ? String(initial[k] ?? "") : def);
  const list = (k: string) => (Array.isArray(initial?.[k]) ? (initial![k] as string[]).join("\n") : "");
  const flag = (k: string, def: boolean) => (initial ? initial[k] === true : def);
  const noun = kind === "stay" ? "stay" : kind === "ride" ? "car" : "tour";

  return (
    <form action={action} className="space-y-3 md:space-y-12">
      <input type="hidden" name="kind" value={kind} />
      {editing && <input type="hidden" name="id" value={String(initial!.id)} />}
      <input type="hidden" name="currency" value={val("currency", "KES")} />

      <Section title="the basics" open>
        <Text name="title" label={kind === "stay" ? "Name of the apartment" : kind === "ride" ? "Name of the car" : "Name of the tour"} required wide defaultValue={val("title")} />
        <Text name="tagline" label="One line tagline" hint="A short line shown under the name on the listing page." wide defaultValue={val("tagline")} placeholder="A short, inviting line shown under the name" />

        {locations.length === 0 ? (
          <p className="text-sm sm:col-span-2">
            There are no locations yet.{" "}
            <Link href="/admin/locations" className="underline decoration-accent underline-offset-4">
              Add one on the Locations page
            </Link>{" "}
            first.
          </p>
        ) : (
          <Pick
            name="location_id" label="Location" wide defaultValue={val("location_id")}
            options={locations.map((l) => [l.id, l.name])}
            hint="Guests search by location first, so this decides where the listing appears."
          />
        )}

        {kind === "stay" && (
          <Text name="area" label="Neighbourhood or estate" hint="Shown beside the location, for example Nyali." wide defaultValue={val("area")} placeholder="Nyali" />
        )}
        {kind === "ride" && (
          <>
            <Text name="category" label="Type" defaultValue={val("category")} placeholder="SUV, saloon, van" />
            <Text name="year" label="Year" type="number" min={1990} max={2100} defaultValue={val("year")} />
            <Text name="make" label="Make" defaultValue={val("make")} placeholder="Toyota" />
            <Text name="model" label="Model" defaultValue={val("model")} placeholder="Land Cruiser Prado" />
          </>
        )}
        <Area name="description" label="Description" rows={7} wide defaultValue={val("description")} hint="Blank lines make new paragraphs." />
      </Section>

      {kind === "stay" && (
        <>
          <Section title="space and rules">
            <Text name="bedrooms" label="Bedrooms" type="number" min={0} defaultValue={val("bedrooms", "1")} />
            <Text name="bathrooms" label="Bathrooms" hint="Use 0.5 for a guest toilet." type="number" min={0} step="0.5" defaultValue={val("bathrooms", "1")} />
            <Text name="max_guests" label="Sleeps (guests)" hint="The most guests one booking can have. Guests choose from this on the request form." type="number" min={1} defaultValue={val("max_guests", "2")} />
            <Text name="min_nights" label="Minimum nights" hint="The fewest nights a guest can request." type="number" min={1} defaultValue={val("min_nights", "1")} />
            <Text name="check_in_time" label="Check-in time" hint="Shown to guests, for example 14:00." defaultValue={val("check_in_time", "14:00")} />
            <Text name="check_out_time" label="Check-out time" hint="Shown to guests, for example 10:00." defaultValue={val("check_out_time", "10:00")} />
            <Area name="amenities" label="What is included" rows={7} wide defaultValue={list("amenities")} hint="One item per line, for example: Sea-view balcony" />
            <Area name="house_rules" label="House rules" rows={4} wide defaultValue={val("house_rules")} />
          </Section>
          <Section title="price (KES)" open>
            <Text name="price_per_night" label="Price per night" hint="In Kenya shillings. Shown on cards and on the stay page." type="number" min={0} required defaultValue={val("price_per_night")} />
          </Section>
          <Section title="airport and SGR transfers">
            <Check
              name="transfers_enabled" label="Offer pickup and drop off from the airport or SGR"
              hint="The prices are set for each place on the Locations page."
              checked={flag("transfers_enabled", true)}
            />
          </Section>
        </>
      )}

      {kind === "ride" && (
        <>
          <Section title="the car">
            <Text name="seats" label="Seats" hint="The most passengers one booking can have." type="number" min={1} defaultValue={val("seats", "4")} />
            <Text name="units" label="Units" type="number" min={1} defaultValue={val("units", "1")} hint="How many identical cars you have. Use 1 for a single car." />
            <Pick name="transmission" label="Gearbox" defaultValue={val("transmission", "automatic")} options={[["automatic", "Automatic"], ["manual", "Manual"]]} />
            <Text name="fuel" label="Fuel" defaultValue={val("fuel")} placeholder="Petrol, diesel, hybrid" />
            <Check
              name="or_similar" label='Show "or similar" after the name'
              hint="Use it when you may give a similar car instead. The similar car policy is shown on this car."
              checked={flag("or_similar", false)}
            />
            <Area name="features" label="Features" rows={6} wide defaultValue={list("features")} hint="One item per line, for example: Air conditioning" />
          </Section>
          <Section title="price and rules (KES)">
            <Text name="price_per_day" label="Self-drive price per day" type="number" min={0} defaultValue={val("price_per_day")} hint="Leave empty if this car is only offered with a chauffeur." />
            <Text name="chauffeur_price_per_day" label="Chauffeured price per day" type="number" min={0} defaultValue={val("chauffeur_price_per_day")} hint="Leave empty if there is no chauffeur option. This is the full price with the driver." />
            <Text name="min_days" label="Minimum days" hint="The fewest days someone can rent the car." type="number" min={1} defaultValue={val("min_days", "1")} />
            <Text name="deposit" label="Deposit" hint="Shown to guests on the car page. You collect it yourself." type="number" min={0} defaultValue={val("deposit", "0")} />
            <Check
              name="delivery_enabled" label="Offer delivery and collection"
              hint="At the airport, the SGR, or a place the guest picks on the map."
              checked={flag("delivery_enabled", true)}
            />
          </Section>
        </>
      )}

      {kind === "tour" && (
        <>
          <Section title="the tour">
            <Pick
              name="tour_type" label="Type" hint="A fixed tour has a set plan and price. A guide by the day is hired for one or more days." defaultValue={val("tour_type", "fixed")}
              options={[["fixed", "Fixed tour with a set itinerary"], ["guide", "Guide hired by the day"]]}
            />
            <Text name="duration_text" label="Duration" defaultValue={val("duration_text")} placeholder="Full day, about 8 hours" />
            <Text name="meeting_point" label="Meeting point" hint="Where guests meet you. Shown on the tour page." wide defaultValue={val("meeting_point")} placeholder="Fort Jesus main gate" />
            <Text name="min_people" label="Smallest group" hint="Guests choose a group size between the smallest and the largest." type="number" min={1} defaultValue={val("min_people", "1")} />
            <Text name="max_group" label="Largest group" hint="A bigger group cannot send a request." type="number" min={1} defaultValue={val("max_group", "10")} />
            <Text name="capacity_per_day" label="Groups per day" type="number" min={1} defaultValue={val("capacity_per_day", "1")} hint="How many groups can book the same day." />
            <Area name="languages" label="Languages" rows={3} defaultValue={list("languages")} hint="One per line, for example: English" />
            <Area name="includes" label="What is included" rows={5} defaultValue={list("includes")} hint="One item per line" />
            <Area name="excludes" label="What is not included" rows={5} wide defaultValue={list("excludes")} hint="One item per line, for example: Park entry fees" />
          </Section>
          <Section title="price (KES)" open>
            <Text name="price" label="Price" hint="In Kenya shillings. Choose below whether it is per person, per group or per day." type="number" min={0} required defaultValue={val("price")} />
            <Pick
              name="price_basis" label="Price is" defaultValue={val("price_basis", "per_person")}
              options={[["per_person", "Per person"], ["per_group", "Per group"], ["per_day", "Per day for the group"]]}
              hint="For a guide hired by the day, this is always per day."
            />
          </Section>
        </>
      )}

      <Section title="publishing">
        <Pick
          name="status" label="Status" hint="Only Published listings show on the website. Use Draft to keep one private while you finish it." defaultValue={val("status", "draft")}
          options={[["draft", "Draft (hidden from guests)"], ["published", "Published (visible on the website)"], ["archived", "Archived (hidden, kept for records)"]]}
        />
        <Text name="sort_order" label="Display order" type="number" defaultValue={val("sort_order", "0")} hint="Lower numbers show first." />
        <Text
          name="slug" label="Web address" wide defaultValue={val("slug")} placeholder={`my-${noun}`}
          hint={editing ? "Changing this breaks links people may have saved." : "Leave blank to create it from the name."}
        />
        <Check name="featured" label="Show on the home page" hint="The home page shows up to three, so choose your best." checked={flag("featured", false)} />
      </Section>

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit" disabled={pending || locations.length === 0}
          className="bg-accent px-8 py-3.5 text-sm tracking-widest text-on-accent transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "Saving..." : editing ? "Save changes" : `Create ${noun}`}
        </button>
        {state.error && <p role="alert" className="text-sm underline decoration-accent underline-offset-4">{state.error}</p>}
        {state.saved && <p role="status" className="text-sm text-muted">Saved. The website is updated.</p>}
      </div>
    </form>
  );
}
