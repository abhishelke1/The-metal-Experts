import React from 'react';

/**
 * Bespoke architectural / engineering blueprint SVG drawings for each fabrication service.
 * Shown only while a photo slot is in `isPlaceholder: true` state so placeholders
 * look cohesive and clearly labeled rather than using unrelated stock photos.
 */
export function FabricationSchematic({ type = 'hero-workshop', theme = 'dark' }) {
  const strokeMain = theme === 'dark' ? '#B7B8B4' : '#2E3338';
  const strokeMuted = theme === 'dark' ? '#43484D' : '#A8A397';
  const accent = '#D8662C';

  switch (type) {
    case 'industrial-sheds':
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          {/* Truss Shed Elevation */}
          <g stroke={strokeMuted} strokeWidth="1" strokeDasharray="4 4">
            <line x1="60" y1="350" x2="580" y2="350" />
            <line x1="90" y1="90" x2="90" y2="365" />
            <line x1="550" y1="90" x2="550" y2="365" />
          </g>
          {/* Steel Columns */}
          <g stroke={strokeMain} strokeWidth="3.5" fill="none">
            <rect x="94" y="160" width="14" height="190" />
            <rect x="532" y="160" width="14" height="190" />
            <line x1="76" y1="350" x2="126" y2="350" strokeWidth="5" />
            <line x1="514" y1="350" x2="564" y2="350" strokeWidth="5" />
            {/* Gabled Truss */}
            <polyline points="82,160 320,86 558,160" strokeWidth="3.5" />
            <line x1="94" y1="160" x2="546" y2="160" strokeWidth="2.5" />
            {/* Truss Web Members */}
            <polyline
              points="154,160 154,137 210,160 210,120 265,160 265,103 320,160 320,86 375,160 375,103 430,160 430,120 486,160 486,137"
              strokeWidth="1.8"
            />
          </g>
          {/* Weld gusset highlight points */}
          <g fill={accent}>
            <circle cx="320" cy="86" r="4.5" />
            <circle cx="101" cy="160" r="4.5" />
            <circle cx="539" cy="160" r="4.5" />
            <path d="M94 210 L132 160" stroke={accent} strokeWidth="2" />
            <path d="M546 210 L508 160" stroke={accent} strokeWidth="2" />
          </g>
          <text x="112" y="72" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            TRUSS PITCH · CLEAR SPAN BAY
          </text>
        </svg>
      );

    case 'safety-doors':
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          <g stroke={strokeMain} fill="none">
            {/* Outer Angle Frame */}
            <rect x="205" y="45" width="230" height="330" strokeWidth="4" />
            <rect x="219" y="59" width="202" height="302" strokeWidth="2" />
            {/* Security Bars */}
            {[249, 279, 309, 339, 369, 399].map((x) => (
              <line key={x} x1={x} y1="68" x2={x} y2="352" strokeWidth="2" />
            ))}
            {/* Horizontal Cross Rails */}
            <line x1="219" y1="150" x2="421" y2="150" strokeWidth="2.5" />
            <line x1="219" y1="265" x2="421" y2="265" strokeWidth="2.5" />
            {/* Lock Box */}
            <rect x="219" y="192" width="24" height="44" stroke={accent} strokeWidth="2.5" />
            <circle cx="231" cy="208" r="3" fill={accent} />
            {/* Hinges */}
            <rect x="421" y="92" width="9" height="22" fill={accent} stroke="none" />
            <rect x="421" y="200" width="9" height="22" fill={accent} stroke="none" />
            <rect x="421" y="308" width="9" height="22" fill={accent} stroke="none" />
          </g>
          <line x1="175" y1="45" x2="175" y2="375" stroke={strokeMuted} strokeDasharray="3 3" />
          <text x="205" y="34" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            MS FRAME · MESH + LOCK BOX
          </text>
        </svg>
      );

    case 'custom-gates':
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          {/* Compound Pillars */}
          <g stroke={strokeMain} fill="none">
            <rect x="65" y="100" width="42" height="245" strokeWidth="2.5" />
            <rect x="533" y="100" width="42" height="245" strokeWidth="2.5" />
            {/* Sliding / Swing Gate Frame */}
            <rect x="115" y="128" width="410" height="202" strokeWidth="4" />
            {/* Lower privacy steel sheet bay */}
            <rect x="122" y="232" width="396" height="92" strokeWidth="2" />
            <line x1="122" y1="232" x2="518" y2="324" stroke={strokeMuted} strokeWidth="1" />
            {/* Vertical upper bars */}
            {Array.from({ length: 15 }).map((_, idx) => {
              const x = 144 + idx * 25;
              return <line key={x} x1={x} y1="132" x2={x} y2="232" strokeWidth="2" />;
            })}
            {/* Track rail */}
            <line x1="65" y1="345" x2="590" y2="345" stroke={accent} strokeWidth="3" />
            <circle cx="155" cy="338" r="7" stroke={accent} strokeWidth="2.2" />
            <circle cx="485" cy="338" r="7" stroke={accent} strokeWidth="2.2" />
          </g>
          <text x="115" y="112" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            DRIVEWAY CLEARANCE · ROLLER TRACK
          </text>
        </svg>
      );

    case 'railing-works':
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          {/* Stair Steps Profile */}
          <polyline
            points="95,335 165,335 165,295 235,295 235,255 305,255 305,215 375,215 375,175 445,175 445,135 535,135"
            fill="none"
            stroke={strokeMuted}
            strokeWidth="2.5"
          />
          {/* Inclined Railing Handrail */}
          <g stroke={strokeMain} fill="none">
            <line x1="120" y1="230" x2="465" y2="38" strokeWidth="4.5" />
            <line x1="465" y1="38" x2="545" y2="38" strokeWidth="4.5" />
            <line x1="120" y1="265" x2="465" y2="73" strokeWidth="1.8" />
            <line x1="120" y1="295" x2="465" y2="103" strokeWidth="1.8" />
            {/* Baluster Posts */}
            {[
              [125, 335, 227],
              [195, 295, 188],
              [265, 255, 149],
              [335, 215, 110],
              [405, 175, 71],
              [465, 135, 38],
              [535, 135, 38],
            ].map(([x, yBottom, yTop], i) => (
              <g key={i}>
                <line x1={x} y1={yBottom} x2={x} y2={yTop} strokeWidth="2.8" />
                <rect x={x - 7} y={yBottom - 3} width="14" height="5" fill={accent} stroke="none" />
              </g>
            ))}
          </g>
          <text x="110" y="90" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            STEP PITCH TEMPLATED · ANCHOR POSTS
          </text>
        </svg>
      );

    case 'grill-windows':
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          {/* Isometric / Projected Box Grill */}
          <g stroke={strokeMain} fill="none">
            {/* Back wall opening */}
            <rect x="135" y="95" width="330" height="225" stroke={strokeMuted} strokeWidth="2" />
            {/* Projected front face */}
            <rect x="175" y="115" width="330" height="225" strokeWidth="3.5" />
            {/* Projection depth arms */}
            <line x1="135" y1="95" x2="175" y2="115" strokeWidth="2.5" stroke={accent} />
            <line x1="465" y1="95" x2="505" y2="115" strokeWidth="2.5" stroke={accent} />
            <line x1="135" y1="320" x2="175" y2="340" strokeWidth="2.5" stroke={accent} />
            <line x1="465" y1="320" x2="505" y2="340" strokeWidth="2.5" stroke={accent} />
            {/* Vertical Grid Bars */}
            {Array.from({ length: 8 }).map((_, i) => {
              const x = 212 + i * 37;
              return <line key={x} x1={x} y1="115" x2={x} y2="340" strokeWidth="2" />;
            })}
            {/* Horizontal Tie Bars */}
            <line x1="175" y1="190" x2="505" y2="190" strokeWidth="2" />
            <line x1="175" y1="265" x2="505" y2="265" strokeWidth="2" />
          </g>
          <text x="135" y="75" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            PROJECTED BOX GRILL · MASON ANCHORS
          </text>
        </svg>
      );

    case 'sliding-windows':
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          <g stroke={strokeMain} fill="none">
            {/* Outer 3-Track Frame */}
            <rect x="95" y="75" width="450" height="260" strokeWidth="4" />
            {/* 3 Overlapping Sashes */}
            <rect x="108" y="88" width="160" height="234" strokeWidth="2.5" />
            <rect x="242" y="88" width="160" height="234" strokeWidth="2.5" stroke={accent} />
            <rect x="374" y="88" width="158" height="234" strokeWidth="2.5" />
            {/* Mesh hatch indicator on middle sash */}
            <line x1="252" y1="98" x2="392" y2="312" stroke={strokeMuted} strokeDasharray="3 3" />
            <line x1="392" y1="98" x2="252" y2="312" stroke={strokeMuted} strokeDasharray="3 3" />
            {/* Direction arrows */}
            <line x1="145" y1="205" x2="215" y2="205" stroke={accent} strokeWidth="2" />
            <polyline points="205,199 215,205 205,211" stroke={accent} strokeWidth="2" />
            <line x1="425" y1="205" x2="495" y2="205" stroke={accent} strokeWidth="2" />
            <polyline points="435,199 425,205 435,211" stroke={accent} strokeWidth="2" />
            {/* Bottom 3-Track Sill Cross Section Detail */}
            <polyline points="95,358 545,358" strokeWidth="3" />
            <polyline points="120,358 120,348 135,348 135,358" stroke={accent} strokeWidth="2" />
            <polyline points="295,358 295,348 310,348 310,358" stroke={accent} strokeWidth="2" />
            <polyline points="485,358 485,348 500,348 500,358" stroke={accent} strokeWidth="2" />
          </g>
          <text x="95" y="58" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            3-TRACK ALUMINIUM SECTION · GLASS + MESH
          </text>
        </svg>
      );

    case 'metal-stands':
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          <g stroke={strokeMain} fill="none">
            {/* Heavy Rack / Tank Frame */}
            <polygon points="160,115 430,115 480,150 210,150" strokeWidth="3" />
            {/* Legs */}
            <line x1="160" y1="115" x2="160" y2="345" strokeWidth="3.5" />
            <line x1="210" y1="150" x2="210" y2="365" strokeWidth="3.5" />
            <line x1="480" y1="150" x2="480" y2="365" strokeWidth="3.5" />
            <line x1="430" y1="115" x2="430" y2="345" strokeWidth="2.5" stroke={strokeMuted} />
            {/* Mid Shelf */}
            <polygon points="160,235 430,235 480,265 210,265" strokeWidth="2.2" />
            {/* Diagonal Gusset Bracing */}
            <line x1="210" y1="150" x2="480" y2="265" stroke={accent} strokeWidth="2" />
            <line x1="210" y1="265" x2="480" y2="150" stroke={accent} strokeWidth="1.5" strokeDasharray="5 3" />
            {/* Floor Base Plates */}
            <rect x="148" y="345" width="24" height="7" fill={accent} stroke="none" />
            <rect x="198" y="365" width="24" height="7" fill={accent} stroke="none" />
            <rect x="468" y="365" width="24" height="7" fill={accent} stroke="none" />
          </g>
          <text x="160" y="92" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            CROSS-BRACED LOAD STAND · GUSSET CORNERS
          </text>
        </svg>
      );

    case 'solar-panel-installation':
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          <g stroke={strokeMain} fill="none">
            {/* Roof Slab */}
            <line x1="70" y1="345" x2="570" y2="345" strokeWidth="4" />
            {/* High-raise legs */}
            <line x1="155" y1="215" x2="155" y2="345" strokeWidth="3.5" />
            <line x1="330" y1="168" x2="330" y2="345" strokeWidth="3.5" />
            <line x1="485" y1="126" x2="485" y2="345" strokeWidth="3.5" />
            {/* Bracing */}
            <line x1="155" y1="265" x2="330" y2="215" stroke={accent} strokeWidth="2" />
            <line x1="330" y1="215" x2="485" y2="170" stroke={accent} strokeWidth="2" />
            {/* Anchor base plates */}
            <rect x="140" y="338" width="30" height="7" fill={accent} stroke="none" />
            <rect x="315" y="338" width="30" height="7" fill={accent} stroke="none" />
            <rect x="470" y="338" width="30" height="7" fill={accent} stroke="none" />
            {/* Angled Solar Panel Array */}
            <polygon points="115,220 515,112 530,132 130,240" strokeWidth="3.5" />
            <line x1="215" y1="193" x2="230" y2="213" strokeWidth="1.8" />
            <line x1="315" y1="166" x2="330" y2="186" strokeWidth="1.8" />
            <line x1="415" y1="139" x2="430" y2="159" strokeWidth="1.8" />
            {/* Sun tilt arc */}
            <path d="M510 345 L555 345" stroke={strokeMuted} />
            <path d="M120 82 L150 112" stroke={accent} strokeWidth="2.5" />
            <circle cx="110" cy="72" r="14" stroke={accent} strokeWidth="2" />
          </g>
          <text x="165" y="88" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            HIGH-RAISE SOLAR MOUNT · USABLE TERRACE BELOW
          </text>
        </svg>
      );

    default:
      // hero-workshop composite precision plate
      return (
        <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
          <g stroke={strokeMuted} strokeWidth="1" fill="none">
            <rect x="36" y="36" width="568" height="348" />
            <line x1="36" y1="210" x2="604" y2="210" strokeDasharray="5 5" />
            <line x1="320" y1="36" x2="320" y2="384" strokeDasharray="5 5" />
          </g>
          {/* Steel I-Beam Section + Weld Seam + Gate Isometric */}
          <g stroke={strokeMain} fill="none">
            {/* Structural Frame */}
            <polygon points="88,285 275,285 275,115 88,115" strokeWidth="3" />
            <line x1="88" y1="175" x2="275" y2="175" strokeWidth="2" />
            {Array.from({ length: 6 }).map((_, i) => (
              <line key={i} x1={115 + i * 28} y1="115" x2={115 + i * 28} y2="285" strokeWidth="1.6" />
            ))}
            {/* Structural Truss Wing */}
            <polyline points="305,285 305,135 552,88 552,285" strokeWidth="3" />
            <line x1="305" y1="165" x2="552" y2="165" strokeWidth="2.2" />
            <polyline points="305,165 366,124 428,165 490,100 552,165" strokeWidth="1.8" />
            {/* Weld Spark Focal Point */}
            <polygon points="278,285 290,298 302,285" fill={accent} stroke="none" />
            <line x1="290" y1="278" x2="290" y2="245" stroke={accent} strokeWidth="2.2" />
            <line x1="286" y1="280" x2="265" y2="255" stroke={accent} strokeWidth="2" />
            <line x1="294" y1="280" x2="315" y2="255" stroke={accent} strokeWidth="2" />
          </g>
          <text x="52" y="64" fill={strokeMain} fontSize="11" fontFamily="monospace" letterSpacing="2">
            THE METAL EXPERTS · WORKSHOP & SITE FABRICATION
          </text>
          <text x="52" y="366" fill={accent} fontSize="11" fontFamily="monospace" letterSpacing="1.5">
            NASHIK · MS / SS / ALUMINIUM STRUCTURAL SPEC
          </text>
        </svg>
      );
  }
}
