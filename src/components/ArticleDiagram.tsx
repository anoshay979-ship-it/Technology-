import React from 'react';

interface ArticleDiagramProps {
  variant: 'student-kit' | 'usbc-architecture' | 'desk-ergonomics';
  title?: string;
  className?: string;
}

export const ArticleDiagram: React.FC<ArticleDiagramProps> = ({
  variant,
  title,
  className = '',
}) => {
  if (variant === 'student-kit') {
    return (
      <div
        className={`relative w-full h-full bg-[#0B1220] text-[#F8FAFC] flex items-center justify-center overflow-hidden ${className}`}
        role="img"
        aria-label={title || 'Portable student laptop accessory kit schematic'}
      >
        <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid-student" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="600" fill="#0B1220" />
          <rect width="800" height="600" fill="url(#grid-student)" />

          {/* Padded Sleeve Outline */}
          <rect x="70" y="90" width="320" height="230" rx="14" fill="#111C33" stroke="#2563EB" strokeWidth="2" />
          <rect x="88" y="108" width="284" height="194" rx="8" fill="none" stroke="#22D3EE" strokeWidth="1.25" strokeDasharray="6 4" />
          <text x="108" y="142" fill="#22D3EE" fontSize="13" fontFamily="JetBrains Mono, monospace">01. PADDED SLEEVE</text>
          <text x="108" y="166" fill="#CBD5E1" fontSize="15" fontFamily="Inter, sans-serif">360° Corner Bumper</text>
          <rect x="108" y="190" width="244" height="86" rx="6" fill="#0B1220" stroke="#334155" strokeWidth="1.2" />
          <line x1="128" y1="222" x2="332" y2="222" stroke="#475569" strokeWidth="2" />
          <line x1="128" y1="244" x2="275" y2="244" stroke="#334155" strokeWidth="2" />

          {/* Multi-port GaN Charger */}
          <rect x="440" y="90" width="290" height="165" rx="14" fill="#111C33" stroke="#334155" strokeWidth="1.5" />
          <text x="464" y="126" fill="#22D3EE" fontSize="13" fontFamily="JetBrains Mono, monospace">02. 65W–100W GAN CHARGER</text>
          <rect x="468" y="150" width="96" height="78" rx="8" fill="#0B1220" stroke="#2563EB" strokeWidth="2" />
          <rect x="488" y="172" width="26" height="10" rx="4" fill="#22D3EE" />
          <rect x="488" y="192" width="26" height="10" rx="4" fill="#2563EB" />
          <line x1="564" y1="177" x2="625" y2="177" stroke="#22D3EE" strokeWidth="2" />
          <line x1="564" y1="197" x2="625" y2="197" stroke="#2563EB" strokeWidth="2" />
          <text x="632" y="181" fill="#F8FAFC" fontSize="13" fontFamily="JetBrains Mono, monospace">Laptop PD</text>
          <text x="632" y="201" fill="#94A3B8" fontSize="13" fontFamily="JetBrains Mono, monospace">Phone USB-C</text>

          {/* Compact USB-C Hub & Bluetooth Mouse */}
          <rect x="440" y="285" width="290" height="225" rx="14" fill="#111C33" stroke="#334155" strokeWidth="1.5" />
          <text x="464" y="322" fill="#22D3EE" fontSize="13" fontFamily="JetBrains Mono, monospace">03. HUB + BLUETOOTH MOUSE</text>
          <rect x="466" y="348" width="138" height="46" rx="8" fill="#0B1220" stroke="#22D3EE" strokeWidth="1.5" />
          <text x="482" y="376" fill="#E2E8F0" fontSize="13" fontFamily="JetBrains Mono, monospace">HDMI · USB-A · SD</text>
          <ellipse cx="668" cy="400" rx="34" ry="52" fill="#0B1220" stroke="#2563EB" strokeWidth="2" />
          <line x1="668" y1="358" x2="668" y2="386" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
          <text x="466" y="478" fill="#94A3B8" fontSize="14" fontFamily="Inter, sans-serif">Port-Free Wireless Input</text>

          {/* Foldable Stand */}
          <rect x="70" y="350" width="320" height="160" rx="14" fill="#111C33" stroke="#334155" strokeWidth="1.5" />
          <text x="96" y="388" fill="#22D3EE" fontSize="13" fontFamily="JetBrains Mono, monospace">04. FOLDABLE ALUMINUM RISER</text>
          <polyline points="110,475 240,418 295,475" fill="none" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="110" y1="475" x2="320" y2="475" stroke="#475569" strokeWidth="2" />
          <text x="110" y="440" fill="#CBD5E1" fontSize="13" fontFamily="JetBrains Mono, monospace">15°–35°</text>
        </svg>
      </div>
    );
  }

  if (variant === 'usbc-architecture') {
    return (
      <div
        className={`relative w-full h-full bg-[#0B1220] text-[#F8FAFC] flex items-center justify-center overflow-hidden ${className}`}
        role="img"
        aria-label={title || 'USB-C Hub power delivery and bandwidth architecture diagram'}
      >
        <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid-usbc" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#1E293B" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="600" fill="#0B1220" />
          <rect width="800" height="600" fill="url(#grid-usbc)" />

          {/* Host Laptop Node */}
          <rect x="64" y="210" width="170" height="180" rx="12" fill="#111C33" stroke="#2563EB" strokeWidth="2" />
          <text x="86" y="248" fill="#22D3EE" fontSize="12" fontFamily="JetBrains Mono, monospace">HOST LAPTOP</text>
          <text x="86" y="276" fill="#F8FAFC" fontSize="17" fontWeight="600" fontFamily="Space Grotesk, sans-serif">USB-C Port</text>
          <text x="86" y="306" fill="#94A3B8" fontSize="13" fontFamily="Inter, sans-serif">DP Alt Mode</text>
          <text x="86" y="328" fill="#94A3B8" fontSize="13" fontFamily="Inter, sans-serif">+ Power Delivery</text>
          <text x="86" y="350" fill="#94A3B8" fontSize="13" fontFamily="Inter, sans-serif">+ 10 Gbps Data</text>

          {/* Host Link */}
          <line x1="234" y1="300" x2="318" y2="300" stroke="#22D3EE" strokeWidth="4" />
          <circle cx="276" cy="300" r="6" fill="#22D3EE" />

          {/* Central Hub Controller */}
          <rect x="318" y="130" width="160" height="340" rx="14" fill="#16223B" stroke="#22D3EE" strokeWidth="2" />
          <text x="342" y="170" fill="#22D3EE" fontSize="12" fontFamily="JetBrains Mono, monospace">HUB CONTROLLER</text>
          <text x="342" y="198" fill="#F8FAFC" fontSize="17" fontWeight="600" fontFamily="Space Grotesk, sans-serif">USB-C Hub</text>
          <rect x="342" y="226" width="112" height="44" rx="6" fill="#0B1220" stroke="#334155" />
          <text x="354" y="253" fill="#CBD5E1" fontSize="12" fontFamily="JetBrains Mono, monospace">~15W Overhead</text>
          <rect x="342" y="286" width="112" height="44" rx="6" fill="#0B1220" stroke="#334155" />
          <text x="354" y="313" fill="#CBD5E1" fontSize="12" fontFamily="JetBrains Mono, monospace">DP 1.4 Split</text>
          <rect x="342" y="346" width="112" height="44" rx="6" fill="#0B1220" stroke="#334155" />
          <text x="354" y="373" fill="#CBD5E1" fontSize="12" fontFamily="JetBrains Mono, monospace">USB 3.2 Bus</text>

          {/* Output Lanes */}
          <line x1="478" y1="165" x2="545" y2="120" stroke="#2563EB" strokeWidth="2.5" />
          <line x1="478" y1="255" x2="545" y2="235" stroke="#22D3EE" strokeWidth="2.5" />
          <line x1="478" y1="345" x2="545" y2="355" stroke="#60A5FA" strokeWidth="2.5" />
          <line x1="478" y1="425" x2="545" y2="475" stroke="#94A3B8" strokeWidth="2.5" />

          {/* Destination Cards */}
          <rect x="545" y="75" width="200" height="84" rx="10" fill="#111C33" stroke="#2563EB" strokeWidth="1.5" />
          <text x="565" y="108" fill="#22D3EE" fontSize="12" fontFamily="JetBrains Mono, monospace">100W PD IN → 85W OUT</text>
          <text x="565" y="134" fill="#F8FAFC" fontSize="14" fontFamily="Inter, sans-serif">Pass-Through Charging</text>

          <rect x="545" y="190" width="200" height="84" rx="10" fill="#111C33" stroke="#22D3EE" strokeWidth="1.5" />
          <text x="565" y="223" fill="#22D3EE" fontSize="12" fontFamily="JetBrains Mono, monospace">HDMI 2.0 / DP ALT</text>
          <text x="565" y="249" fill="#F8FAFC" fontSize="14" fontFamily="Inter, sans-serif">4K @ 60 Hz Display</text>

          <rect x="545" y="308" width="200" height="84" rx="10" fill="#111C33" stroke="#334155" strokeWidth="1.5" />
          <text x="565" y="341" fill="#60A5FA" fontSize="12" fontFamily="JetBrains Mono, monospace">USB 3.2 GEN 2</text>
          <text x="565" y="367" fill="#F8FAFC" fontSize="14" fontFamily="Inter, sans-serif">5–10 Gbps SSD &amp; Peripherals</text>

          <rect x="545" y="426" width="200" height="84" rx="10" fill="#111C33" stroke="#334155" strokeWidth="1.5" />
          <text x="565" y="459" fill="#94A3B8" fontSize="12" fontFamily="JetBrains Mono, monospace">UHS-II SD + RJ45</text>
          <text x="565" y="485" fill="#F8FAFC" fontSize="14" fontFamily="Inter, sans-serif">Media &amp; Gigabit LAN</text>
        </svg>
      </div>
    );
  }

  // desk-ergonomics
  return (
    <div
      className={`relative w-full h-full bg-[#0B1220] text-[#F8FAFC] flex items-center justify-center overflow-hidden ${className}`}
      role="img"
      aria-label={title || 'Ergonomic clean laptop desk setup blueprint'}
    >
      <svg viewBox="0 0 800 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid-desk" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="600" fill="#0B1220" />
        <rect width="800" height="600" fill="url(#grid-desk)" />

        {/* Desk Surface */}
        <rect x="70" y="95" width="660" height="410" rx="16" fill="#111C33" stroke="#334155" strokeWidth="2" />

        {/* Under-Desk Cable Tray Zone */}
        <rect x="130" y="116" width="540" height="54" rx="8" fill="#0B1220" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="152" y="148" fill="#22D3EE" fontSize="13" fontFamily="JetBrains Mono, monospace">HIDDEN CABLE TRAY · SURGE STRIP · SINGLE USB-C LEAD</text>

        {/* Elevated Laptop Zone */}
        <rect x="260" y="196" width="280" height="120" rx="10" fill="#16223B" stroke="#22D3EE" strokeWidth="2" />
        <text x="284" y="232" fill="#22D3EE" fontSize="12" fontFamily="JetBrains Mono, monospace">EYE-LEVEL RISER ZONE</text>
        <text x="284" y="260" fill="#F8FAFC" fontSize="16" fontWeight="600" fontFamily="Space Grotesk, sans-serif">Laptop Stand + Dock</text>
        <text x="284" y="286" fill="#94A3B8" fontSize="13" fontFamily="Inter, sans-serif">Top bezel near eye line</text>

        {/* Desk Mat + Keyboard + Mouse Zone */}
        <rect x="160" y="340" width="480" height="136" rx="10" fill="#0B1220" stroke="#475569" strokeWidth="1.5" />
        <text x="184" y="370" fill="#94A3B8" fontSize="12" fontFamily="JetBrains Mono, monospace">MATTE DESK PAD ZONE</text>
        <rect x="188" y="388" width="270" height="64" rx="6" fill="#16223B" stroke="#2563EB" strokeWidth="1.5" />
        <text x="208" y="425" fill="#E2E8F0" fontSize="14" fontFamily="Inter, sans-serif">Low-Profile Keyboard</text>

        <rect x="490" y="388" width="120" height="64" rx="32" fill="#16223B" stroke="#22D3EE" strokeWidth="1.5" />
        <text x="515" y="425" fill="#E2E8F0" fontSize="13" fontFamily="Inter, sans-serif">Mouse</text>

        {/* Task Lighting Callout */}
        <circle cx="132" cy="245" r="34" fill="#16223B" stroke="#FBBF24" strokeWidth="2" />
        <text x="115" y="250" fill="#FDE68A" fontSize="12" fontFamily="JetBrains Mono, monospace">LAMP</text>
        <line x1="166" y1="245" x2="260" y2="245" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    </div>
  );
};
