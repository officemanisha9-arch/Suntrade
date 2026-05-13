/* eslint-disable no-shadow */

import { useEffect, useRef } from "react";

export default function TickerTape() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!containerRef.current) return;

    const theme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "light"
      : "light";

    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js";
    document.head.appendChild(script);

    const el = document.createElement("tv-ticker-tape");
    el.setAttribute(
      "symbols",
      "BITSTAMP:BTCUSD,BITSTAMP:ETHUSD,CMCMARKETS:GOLD,BINANCE:BTCUSDT,BINANCE:RAVEUSDT.P,BYBIT:ETHUSDT.P,BINANCE:DOGEUSDT,BINGX:BTCUSDT.P,COINBASE:SOLUSD,BYBIT:SOLUSDT.P,CRYPTOCAP:BTC.D,CRYPTOCAP:USDT.D",
    );
    el.setAttribute("hover-type", "chart");
    el.setAttribute("show-hover", "");
    el.setAttribute("theme", theme);
    el.setAttribute("is-transparent", "true");

    containerRef.current.appendChild(el);

    return () => {
      if (containerRef.current) containerRef.current.innerHTML = "";
      if (document.head.contains(script)) document.head.removeChild(script);
    };
  });

  return <div ref={containerRef} />;
}


