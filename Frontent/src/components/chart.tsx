import { useEffect, useRef } from "react";

const TradingViewTickerTape = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Prevent duplicate script loading
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js";
    script.type = "module";
    script.async = true;

    script.innerHTML = `
      {
        "symbols": [
          { "proName": "BINANCE:BTCUSDT", "title": "BTC/USDT" },
          { "proName": "BINANCE:ETHUSDT", "title": "ETH/USDT" },
          { "proName": "BINANCE:SOLUSDT", "title": "SOL/USDT" },
          { "proName": "BINANCE:DOGEUSDT", "title": "DOGE/USDT" },
          { "proName": "BINANCE:BNBUSDT", "title": "BNB/USDT" },
          { "proName": "CRYPTO:BTCUSD", "title": "BTC/USD" },
          { "proName": "COINBASE:RAVEUSD", "title": "RAVE/USD" },
          { "proName": "COINBASE:XRPUSD", "title": "XRP/USD" }
        ],
        "showSymbolLogo": true,
        "isTransparent": false,
        "displayMode": "adaptive",
        "colorTheme": "light",
        "locale": "en"
      }
    `;

    containerRef.current.appendChild(script);
  }, []);

  return (
    <div className="w-full overflow-hidden">
      <div ref={containerRef} />
    </div>
  );
};

export default TradingViewTickerTape;