type RouteLineProps = { compact?: boolean };

export default function RouteLine({ compact = false }: RouteLineProps) {
  const items = ["Supplier", "Receiving", "Storage", "Counter", "You"];
  return (
    <div className={compact ? "route-line compact" : "route-line"} aria-label="Medicine journey: Supplier, Receiving, Storage, Counter, You">
      {items.map((item, index) => (
        <div className="route-step" key={item}>
          <span className="route-dot" />
          <span>{item}</span>
          {index < items.length - 1 && <span className="route-segment" />}
        </div>
      ))}
    </div>
  );
}
