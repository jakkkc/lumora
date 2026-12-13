/** The things guests look for first: price and size, right under the title. */
export default function KeyFacts({ price, unit, items }: { price: string; unit: string; items: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
      <p className="mr-2">
        <span className="text-xl">{price}</span> <span className="text-muted">{unit}</span>
      </p>
      <ul className="contents">
        {items.map((item) => (
          <li key={item} className="rounded-full bg-surface px-3 py-1">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
