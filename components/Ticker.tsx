const TICKER_ITEMS = [
  "FLEX SAE 100R1",
  "FLEX SAE 100R2",
  "FLEX SAE 100R3",
  "FLEX SAE 100R4",
  "FLEX SAE 100R5/R5R",
  "FLEX SAE 100R6",
  "FLEX 3 Wire",
  "FLEX Steam Line HT-1",
  "FLEX Steam Line HT-2",
  "FLEX Petroking",
];

export default function Ticker() {
  // Render the list twice so the CSS animation (translateX -50%) loops seamlessly
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {items.map((item, i) => (
          <div className="ticker-item" key={`${item}-${i}`}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
