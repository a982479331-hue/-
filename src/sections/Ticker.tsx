import { useStore } from '@/contexts/StoreContext';

const colors = ['#000000', '#713ce7', '#e5463a', '#222222'];

export default function Ticker() {
  const { siteConfig } = useStore();

  if (siteConfig.tickerEnabled === false) return null;

  const words = siteConfig.tickerWords
    ? siteConfig.tickerWords.split(/\s+/).filter(Boolean)
    : ['SMART', 'STORES', 'MODERN', 'COMMERCE', 'DIGITAL', 'RETAIL'];

  const items = words.flatMap((word, i) => [
    { type: 'text' as const, content: word },
    { type: 'dot' as const, color: colors[i % colors.length] },
  ]);

  return (
    <section className="w-full h-[200px] border-y border-black/10 overflow-hidden flex items-center bg-white">
      <div className="ticker-track">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center flex-shrink-0">
            {item.type === 'text' ? (
              <span
                className="text-[80px] md:text-[120px] font-bold mx-4 md:mx-6 tracking-tight"
                style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#000' }}
              >
                {item.content}
              </span>
            ) : (
              <span
                className="w-4 h-4 md:w-5 md:h-5 rounded-full flex-shrink-0 mx-2"
                style={{ backgroundColor: item.color }}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
