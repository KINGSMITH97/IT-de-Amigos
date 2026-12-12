export default function ServiceIllustration() {
  return (
    <svg
      className="service-map-illustration"
      viewBox="0 0 620 500"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="service-map-glow">
          <stop stopColor="#dcff45" stopOpacity=".2" />
          <stop offset="1" stopColor="#dcff45" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="service-map-hub" x1="220" y1="190" x2="400" y2="310">
          <stop stopColor="#173638" />
          <stop offset="1" stopColor="#0b2023" />
        </linearGradient>
      </defs>

      <circle cx="310" cy="250" r="205" fill="url(#service-map-glow)" />
      <path className="service-map-route" d="M254 194 190 130M310 190V96m56 98 64-64M254 306l-64 64m120-64v94m56-94 64 64" />
      <path className="service-map-route-flow" d="M254 194 190 130M310 190V96m56 98 64-64M254 306l-64 64m120-64v94m56-94 64 64" />

      <g className="service-map-node">
        <rect x="34" y="52" width="174" height="78" rx="13" />
        <circle className="service-map-icon-disc" cx="62" cy="81" r="16" />
        <path className="service-map-icon" d="M54 81h16M62 73v16M55 74l14 14m0-14L55 88" />
        <text x="86" y="80">NETWORKING</text>
        <text className="service-map-detail" x="86" y="99">Wired · wireless · setup</text>
        <circle className="service-map-status" cx="190" cy="68" r="3" />
      </g>

      <g className="service-map-node">
        <rect x="223" y="18" width="174" height="78" rx="13" />
        <circle className="service-map-icon-disc" cx="251" cy="47" r="16" />
        <path className="service-map-icon" d="m248 39-7 8 7 8m7-16 7 8-7 8m1-19-6 22" />
        <text x="275" y="46">WEBSITES</text>
        <text className="service-map-detail" x="275" y="65">Easy-to-manage sites</text>
        <circle className="service-map-status" cx="379" cy="34" r="3" />
      </g>

      <g className="service-map-node">
        <rect x="412" y="52" width="174" height="78" rx="13" />
        <circle className="service-map-icon-disc" cx="440" cy="81" r="16" />
        <rect className="service-map-icon" x="432" y="74" width="16" height="12" rx="2" />
        <path className="service-map-icon" d="M436 89h8m-4-3v3" />
        <text x="464" y="80">HARDWARE</text>
        <text className="service-map-detail" x="464" y="99">Diagnose · repair · upgrade</text>
        <circle className="service-map-status" cx="568" cy="68" r="3" />
      </g>

      <g className="service-map-node">
        <rect x="34" y="370" width="174" height="78" rx="13" />
        <circle className="service-map-icon-disc" cx="62" cy="399" r="16" />
        <rect className="service-map-icon" x="53" y="392" width="18" height="12" rx="2" />
        <path className="service-map-icon" d="M56 389h12m-12 18h12m-9-12v5m6-5v5" />
        <text x="86" y="398">PRINTERS</text>
        <text className="service-map-detail" x="86" y="417">Setup · repair · maintain</text>
        <circle className="service-map-status" cx="190" cy="386" r="3" />
      </g>

      <g className="service-map-node">
        <rect x="223" y="404" width="174" height="78" rx="13" />
        <circle className="service-map-icon-disc" cx="251" cy="433" r="16" />
        <path className="service-map-icon" d="M242 435v-3a9 9 0 0 1 18 0v3m-18-1v5h4v-6h-4Zm18 0v5h-4v-6h4Zm-4 8h-5" />
        <text x="275" y="432">IT SUPPORT</text>
        <text className="service-map-detail" x="275" y="451">Home · business · help</text>
        <circle className="service-map-status" cx="379" cy="420" r="3" />
      </g>

      <g className="service-map-node">
        <rect x="412" y="370" width="174" height="78" rx="13" />
        <circle className="service-map-icon-disc" cx="440" cy="399" r="16" />
        <path className="service-map-icon" d="M431 394h18v13h-18zm5 13v3m8-3v3m-10 0h14m-12-10 4-3 3 2 4-4" />
        <text x="464" y="398">CCTV INSTALL</text>
        <text className="service-map-detail" x="464" y="417">Supply · configure · install</text>
        <circle className="service-map-status" cx="568" cy="386" r="3" />
      </g>

      <g className="service-map-hub">
        <rect x="220" y="190" width="180" height="120" rx="22" fill="url(#service-map-hub)" />
        <image
          href="/amigos-logo-symbol.png"
          x="284"
          y="193"
          width="52"
          height="46"
        />
        <text className="service-map-brand" x="310" y="260" textAnchor="middle">AMIGOS</text>
        <text className="service-map-subbrand" x="310" y="274" textAnchor="middle">IT SERVICES</text>
        <text className="service-map-caption" x="310" y="296" textAnchor="middle">IT · WEB · DIGITAL MARKETING</text>
      </g>
    </svg>
  );
}
