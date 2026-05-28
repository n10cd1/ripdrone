export default function Marquee() {
  const items = [
    "RIP CURRENTS KILL ~100 PEOPLE A YEAR",
    "EVERY SECOND COUNTS",
    "AUTONOMOUS RESPONSE",
    "SELF-INFLATING FLOATIE",
    "EYE IN THE SKY",
    "BEACH SAFETY, REENGINEERED",
  ];
  const track = [...items, ...items];
  return (
    <div
      className="border-y-2 border-black bg-black text-white overflow-hidden"
      data-testid="marquee"
    >
      <div className="marquee-track py-4">
        {track.map((t, i) => (
          <div key={i} className="flex items-center px-8 whitespace-nowrap">
            <span className="font-display font-black uppercase tracking-tight text-2xl lg:text-3xl">
              {t}
            </span>
            <span className="mx-8 text-rd-yellow text-xl">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
