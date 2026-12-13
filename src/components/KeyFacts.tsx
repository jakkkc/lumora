/** The things guests look for first: price and size, right under the title. */
export default function KeyFacts({ price, unit, items }: { price: string; unit: string; items: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
      <p className="mr-2">
        <span className="text-xl tracking-wide">{price}</span> <span className="text-xs tracking-[0.14em] text-muted">{unit}</span>
      </p>
      <ul className="contents">
        {items.map((item) => (
          <li key={item} className="rounded-full border border-line px-3 py-1 text-xs tracking-[0.1em]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
