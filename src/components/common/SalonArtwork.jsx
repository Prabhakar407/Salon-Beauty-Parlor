import React from 'react';

const DARK_PALETTES = {
  'hero-sanctuary': { bgFrom: '#264233', bgTo: '#2F3C35', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#2B362E' },
  'hair-artistry': { bgFrom: '#264233', bgTo: '#2F3C35', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#2B362E' },
  'facial-ritual': { bgFrom: '#2F3C35', bgTo: '#264233', accent: '#BCC2A8', secondary: '#B5A486', ink: '#E8E7E2', glow: '#2B362E' },
  'bridal-atelier': { bgFrom: '#264233', bgTo: '#2B362E', accent: '#BCC2A8', secondary: '#B5A486', ink: '#E8E7E2', glow: '#2F3C35' },
  'nail-spa': { bgFrom: '#2F3C35', bgTo: '#264233', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#2B362E' },
  'body-holistic': { bgFrom: '#264233', bgTo: '#2F3C35', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#2B362E' },
  'mens-grooming': { bgFrom: '#2B362E', bgTo: '#264233', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#2F3C35' },
  'mens-facial': { bgFrom: '#264233', bgTo: '#2F3C35', accent: '#BCC2A8', secondary: '#B5A486', ink: '#E8E7E2', glow: '#2B362E' },
  'stylist-1': { bgFrom: '#264233', bgTo: '#2F3C35', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#2B362E' },
  'stylist-2': { bgFrom: '#2F3C35', bgTo: '#264233', accent: '#BCC2A8', secondary: '#B5A486', ink: '#E8E7E2', glow: '#2B362E' },
  'stylist-3': { bgFrom: '#264233', bgTo: '#2B362E', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#2F3C35' },
  'stylist-4': { bgFrom: '#2B362E', bgTo: '#2F3C35', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#264233' },
  'stylist-5': { bgFrom: '#264233', bgTo: '#2F3C35', accent: '#B5A486', secondary: '#BCC2A8', ink: '#E8E7E2', glow: '#2B362E' },
};

function renderBeforeAfterScene(variant) {
  const isBefore = variant.endsWith('-before');
  const base = variant.replace(/-(before|after)$/, '');

  const bg = isBefore ? '#2B362E' : '#264233';
  const bg2 = isBefore ? '#1A1C17' : '#2F3C35';
  const line = isBefore ? '#989F8F' : '#BCC2A8';
  const accent = isBefore ? '#989F8F' : '#B5A486';
  const glowOpacity = isBefore ? 0.14 : 0.45;

  return (
    <g>
      <defs>
        <linearGradient id={`ba-bg-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={bg} />
          <stop offset="100%" stopColor={bg2} />
        </linearGradient>
      </defs>
      <rect width="600" height="720" fill={`url(#ba-bg-${variant})`} />
      <circle cx="300" cy="270" r="190" fill="#B5A486" fillOpacity={glowOpacity * 0.35} />
      <path
        d="M120 640V270C120 170.589 200.589 90 300 90C399.411 90 480 170.589 480 270V640"
        stroke={accent}
        strokeWidth="1.5"
        strokeOpacity="0.55"
      />

      {base === 'ba-hair' && (
        <g>
          <circle cx="300" cy="240" r="46" fill="#2F3C35" fillOpacity={isBefore ? 0.3 : 0.7} stroke={line} strokeWidth="1.5" />
          <path d="M220 560C225 460 250 420 300 420C350 420 375 460 380 560" stroke={line} strokeWidth="1.5" fill="#264233" fillOpacity="0.45" />
          {isBefore ? (
            <g>
              {[-60, -35, -10, 15, 40, 65].map((dx, i) => (
                <path key={i} d={`M${300 + dx * 0.4} 195 Q ${280 + dx * 1.4} 310, ${295 + dx * 1.1} 455`} stroke="#7D7466" strokeWidth="3" strokeDasharray="10 6" strokeLinecap="round" />
              ))}
              <rect x="235" y="295" width="130" height="10" rx="5" fill="#9E7E52" fillOpacity="0.45" />
            </g>
          ) : (
            <g>
              {[-65, -42, -20, 0, 22, 44, 66].map((dx, i) => (
                <path key={i} d={`M${300 + dx * 0.45} 190 C ${270 + dx * 1.15} 300, ${325 + dx * 1.1} 395, ${295 + dx * 1.15} 495`} stroke={i % 2 === 0 ? '#BCC2A8' : '#B5A486'} strokeWidth="3.6" strokeLinecap="round" />
              ))}
              <circle cx="365" cy="215" r="5" fill="#BCC2A8" />
              <circle cx="382" cy="235" r="3" fill="#B5A486" />
            </g>
          )}
        </g>
      )}

      {(base === 'ba-mens' || base === 'ba-grey') && (
        <g>
          <path d="M240 285C240 220 266 190 300 190C334 190 360 220 360 285C360 335 335 375 300 375C265 375 240 335 240 285Z" fill="#2F3C35" fillOpacity={isBefore ? 0.25 : 0.65} stroke={line} strokeWidth="1.6" />
          <path d="M210 555C218 465 250 420 300 420C350 420 382 465 390 555" stroke={line} strokeWidth="1.6" fill="#2F3C35" fillOpacity="0.35" />
          {isBefore ? (
            <g>
              <path d="M230 250C222 185 260 155 305 155C350 155 384 185 372 252" stroke="#6E6A63" strokeWidth="10" strokeDasharray="6 5" strokeLinecap="round" />
              <path d="M242 308C242 360 268 398 300 398C332 398 358 360 358 308" stroke={base === 'ba-grey' ? '#A6A29B' : '#6E6A63'} strokeWidth="7" strokeDasharray="5 6" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <path d="M242 238C244 188 270 172 300 172C330 172 356 188 358 238" stroke="#B5A486" strokeWidth="8" strokeLinecap="round" />
              {base === 'ba-grey' && <path d="M254 205C276 188 324 188 346 205" stroke="#BCC2A8" strokeWidth="2.5" strokeLinecap="round" />}
              <path d="M248 310C250 352 272 376 300 376C328 376 350 352 352 310" stroke="#BCC2A8" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="252" y1="304" x2="268" y2="332" stroke="#B5A486" strokeWidth="1.8" />
              <line x1="348" y1="304" x2="332" y2="332" stroke="#B5A486" strokeWidth="1.8" />
            </g>
          )}
        </g>
      )}

      {base === 'ba-skin' && (
        <g>
          <path d="M245 280C245 215 268 185 300 185C332 185 355 215 355 280C355 335 330 370 300 370C270 370 245 335 245 280Z" fill="#2F3C35" fillOpacity={isBefore ? 0.25 : 0.72} stroke={line} strokeWidth="1.6" />
          {isBefore ? (
            <g>
              <circle cx="278" cy="272" r="4" fill="#8C8375" fillOpacity="0.6" />
              <circle cx="320" cy="285" r="3.5" fill="#8C8375" fillOpacity="0.6" />
              <circle cx="295" cy="318" r="4" fill="#8C8375" fillOpacity="0.5" />
              <path d="M254 328C272 356 328 356 346 328" stroke="#8C8375" strokeWidth="3" strokeDasharray="4 4" />
            </g>
          ) : (
            <g>
              <path d="M256 318C276 344 324 344 344 318" stroke="#B5A486" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M366 300C398 288 420 314 408 348C398 376 372 386 358 368C346 352 350 314 366 300Z" fill="#B5A486" fillOpacity="0.35" stroke="#BCC2A8" strokeWidth="1.5" />
              <circle cx="282" cy="252" r="4" fill="#BCC2A8" fillOpacity="0.8" />
              <circle cx="318" cy="252" r="4" fill="#BCC2A8" fillOpacity="0.8" />
            </g>
          )}
        </g>
      )}

      {base === 'ba-bridal' && (
        <g>
          <circle cx="300" cy="255" r="56" fill="#2F3C35" fillOpacity={isBefore ? 0.3 : 0.75} stroke={line} strokeWidth="1.5" />
          <path d="M225 540C235 455 260 420 300 420C340 420 365 455 375 540" stroke={line} strokeWidth="1.5" fill="#264233" fillOpacity="0.45" />
          {isBefore ? (
            <g>
              <path d="M245 245C242 290 238 350 245 405" stroke="#7D756A" strokeWidth="2.5" strokeDasharray="7 5" />
              <path d="M355 245C358 290 362 350 355 405" stroke="#7D756A" strokeWidth="2.5" strokeDasharray="7 5" />
            </g>
          ) : (
            <g>
              <circle cx="300" cy="340" r="34" fill="#B5A486" fillOpacity="0.28" stroke="#BCC2A8" strokeWidth="1.4" />
              {[0, 1, 2, 3, 4].map((i) => {
                const a = (-50 + i * 25) * (Math.PI / 180);
                return <circle key={i} cx={300 + Math.cos(a) * 44} cy={340 + Math.sin(a) * 44} r={i === 2 ? 6.5 : 4.5} fill="#BCC2A8" stroke="#B5A486" strokeWidth="1.2" />;
              })}
              <path d="M250 360C220 435 230 505 260 560" stroke="#BCC2A8" strokeWidth="1.3" strokeOpacity="0.65" />
              <path d="M350 360C380 435 370 505 340 560" stroke="#BCC2A8" strokeWidth="1.3" strokeOpacity="0.65" />
            </g>
          )}
        </g>
      )}
    </g>
  );
}

function renderServicePersonScene(variant, p) {
  switch (variant) {
    case 'atelier-cut':
      return (
        <g>
          {/* Person with layered sculpted bob & stylist shears trimming face-frame */}
          <path d="M225 565C232 475 256 430 300 430C344 430 368 475 375 565" fill="#2F3C35" fillOpacity="0.5" stroke={p.secondary} strokeWidth="1.5" />
          <ellipse cx="300" cy="275" rx="46" ry="58" fill="#2F3C35" fillOpacity="0.65" stroke={p.secondary} strokeWidth="1.6" />
          {/* Layered sculpted hair */}
          <path d="M242 295C238 205 268 182 300 182C332 182 362 205 358 295C362 340 348 365 335 378" stroke={p.accent} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M242 295C238 340 252 365 265 378" stroke={p.accent} strokeWidth="4.5" strokeLinecap="round" />
          {/* Precision stylist shears */}
          <circle cx="385" cy="340" r="14" stroke={p.secondary} strokeWidth="1.5" />
          <circle cx="418" cy="365" r="14" stroke={p.secondary} strokeWidth="1.5" />
          <line x1="375" y1="330" x2="328" y2="270" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="406" y1="356" x2="340" y2="262" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'mens-beard-ritual':
      return (
        <g>
          {/* Bearded man reclined with warm steam towel & straight razor */}
          <path d="M210 565C220 475 252 430 300 430C348 430 380 475 390 565" fill="#2B362E" stroke={p.accent} strokeWidth="1.6" />
          <path d="M248 275C248 215 270 190 300 190C330 190 352 215 352 275C352 330 330 368 300 368C270 368 248 330 248 275Z" fill="#2F3C35" fillOpacity="0.65" stroke={p.secondary} strokeWidth="1.6" />
          {/* Sculpted hair & full beard */}
          <path d="M248 240C250 192 272 175 300 175C328 175 350 192 352 240" stroke={p.accent} strokeWidth="7" strokeLinecap="round" />
          <path d="M250 305C252 355 274 382 300 382C326 382 348 355 350 305" fill="#2B362E" fillOpacity="0.55" stroke={p.secondary} strokeWidth="4" strokeLinecap="round" />
          {/* Warm Steam Towel Wrap */}
          <path d="M242 355C265 385 335 385 358 355L348 415C325 432 275 432 252 415Z" fill="#BCC2A8" fillOpacity="0.22" stroke={p.secondary} strokeWidth="1.5" />
          {/* Straight Razor */}
          <line x1="365" y1="305" x2="425" y2="250" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M365 305L338 332" stroke="#BCC2A8" strokeWidth="3.5" strokeLinecap="round" />
          {/* Rising steam wisps */}
          <path d="M210 340C200 320 216 300 205 280" stroke={p.secondary} strokeWidth="1.2" strokeOpacity="0.6" strokeLinecap="round" />
          <path d="M395 360C385 340 400 320 390 300" stroke={p.secondary} strokeWidth="1.2" strokeOpacity="0.6" strokeLinecap="round" />
        </g>
      );

    case 'mens-grey-blend':
      return (
        <g>
          {/* Man portrait with silver-blended hair & botanical tint brush */}
          <path d="M215 565C225 475 255 430 300 430C345 430 375 475 385 565" fill="#2F3C35" fillOpacity="0.55" stroke={p.accent} strokeWidth="1.6" />
          <ellipse cx="300" cy="278" rx="48" ry="62" fill="#2F3C35" fillOpacity="0.65" stroke={p.secondary} strokeWidth="1.6" />
          {/* Blended dimensional salt-and-pepper strands */}
          <path d="M250 248C252 195 274 176 300 176C326 176 348 195 350 248" stroke="#B5A486" strokeWidth="8" strokeLinecap="round" />
          <path d="M262 212C284 195 316 195 338 212" stroke="#BCC2A8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M270 226C288 214 312 214 330 226" stroke="#BCC2A8" strokeWidth="1.8" strokeLinecap="round" />
          {/* Tint Applicator Brush */}
          <path d="M362 225L415 170" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M342 238L364 216L372 224L350 246Z" fill={p.secondary} />
        </g>
      );

    case 'balayage-lumiere':
      return (
        <g>
          {/* Woman 3/4 back profile with flowing champagne balayage ribbons & tint brush */}
          <path d="M215 570C222 475 252 435 300 435C348 435 378 475 385 570" fill="#2B362E" stroke={p.accent} strokeWidth="1.5" />
          <circle cx="300" cy="235" r="46" fill="#2F3C35" fillOpacity="0.7" stroke={p.secondary} strokeWidth="1.5" />
          {[-56, -34, -12, 10, 32, 54].map((dx, i) => (
            <path
              key={i}
              d={`M${300 + dx * 0.4} 190 C ${268 + dx * 1.15} 295, ${325 + dx * 1.1} 395, ${295 + dx * 1.15} 510`}
              stroke={i % 2 === 0 ? '#BCC2A8' : '#B5A486'}
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
          {/* Stylist balayage brush */}
          <path d="M358 335L428 280" stroke="#BCC2A8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M336 346L358 326L366 338L344 356Z" fill="#B5A486" />
        </g>
      );

    case 'gua-sha-facial':
      return (
        <g>
          {/* Woman resting serenely with Gua Sha stone sculpting jawline */}
          <path d="M225 565C232 475 256 430 300 430C344 430 368 475 375 565" fill="#2F3C35" fillOpacity="0.5" stroke={p.secondary} strokeWidth="1.5" />
          <ellipse cx="295" cy="280" rx="50" ry="64" fill="#2F3C35" fillOpacity="0.72" stroke={p.secondary} strokeWidth="1.6" />
          {/* Closed serene eyes */}
          <path d="M268 270Q278 278 288 270" stroke={p.secondary} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M306 270Q316 278 326 270" stroke={p.secondary} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M286 314Q297 320 308 314" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
          {/* Gua Sha Stone gliding along cheekbone */}
          <path
            d="M342 292C378 278 406 305 394 344C384 374 355 384 338 364C326 346 328 306 342 292Z"
            fill="#B5A486"
            fillOpacity="0.4"
            stroke="#BCC2A8"
            strokeWidth="1.6"
          />
        </g>
      );

    case 'mens-charcoal-facial':
      return (
        <g>
          {/* Man in spa wrap with purifying charcoal mask & bamboo mist */}
          <path d="M210 565C220 475 252 430 300 430C348 430 380 475 390 565" fill="#2B362E" stroke={p.accent} strokeWidth="1.6" />
          <path d="M248 275C248 215 270 190 300 190C330 190 352 215 352 275C352 330 330 368 300 368C270 368 248 330 248 275Z" fill="#2F3C35" fillOpacity="0.7" stroke={p.secondary} strokeWidth="1.6" />
          {/* Detox charcoal zone across forehead & cheeks */}
          <path d="M262 248C275 232 325 232 338 248L332 320C315 335 285 335 268 320Z" fill="#2B362E" fillOpacity="0.72" stroke={p.accent} strokeWidth="1.2" />
          <path d="M272 270Q282 276 292 270" stroke="#BCC2A8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M308 270Q318 276 328 270" stroke="#BCC2A8" strokeWidth="1.5" strokeLinecap="round" />
          {/* Bamboo stalks */}
          <line x1="185" y1="530" x2="185" y2="230" stroke={p.accent} strokeWidth="4" strokeOpacity="0.6" />
          <line x1="205" y1="530" x2="205" y2="290" stroke={p.secondary} strokeWidth="3.5" strokeOpacity="0.45" />
        </g>
      );

    case 'hydra-botanical':
      return (
        <g>
          {/* Person receiving ultrasonic hydro-mist dew infusion */}
          <path d="M225 565C232 475 256 430 300 430C344 430 368 475 375 565" fill="#2F3C35" fillOpacity="0.5" stroke={p.secondary} strokeWidth="1.5" />
          <ellipse cx="295" cy="280" rx="50" ry="64" fill="#2F3C35" fillOpacity="0.72" stroke={p.secondary} strokeWidth="1.6" />
          <path d="M270 272Q280 278 290 272" stroke={p.secondary} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M304 272Q314 278 324 272" stroke={p.secondary} strokeWidth="1.5" strokeLinecap="round" />
          {/* Hydro-Mist Wand & Glowing Dew Drops */}
          <path d="M415 215L358 262" stroke={p.accent} strokeWidth="4" strokeLinecap="round" />
          <circle cx="342" cy="276" r="4" fill="#BCC2A8" />
          <circle cx="328" cy="292" r="3" fill="#B5A486" />
          <circle cx="348" cy="298" r="2.5" fill="#BCC2A8" />
          <circle cx="270" cy="310" r="3.5" fill="#B5A486" fillOpacity="0.8" />
        </g>
      );

    case 'bridal-couture':
      return (
        <g>
          {/* Bride portrait with pearl-pinned low chignon & airbrush veil */}
          <path d="M220 565C230 475 255 430 300 430C345 430 370 475 380 565" fill="#2F3C35" fillOpacity="0.45" stroke={p.secondary} strokeWidth="1.5" />
          <circle cx="295" cy="255" r="50" fill="#2F3C35" fillOpacity="0.7" stroke={p.secondary} strokeWidth="1.6" />
          {/* Low textured chignon & pearls */}
          <circle cx="332" cy="308" r="26" fill="#B5A486" fillOpacity="0.32" stroke={p.secondary} strokeWidth="1.4" />
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (-45 + i * 24) * (Math.PI / 180);
            return <circle key={i} cx={332 + Math.cos(a) * 32} cy={308 + Math.sin(a) * 32} r="4.5" fill="#BCC2A8" stroke="#B5A486" strokeWidth="1" />;
          })}
          {/* Sheer bridal veil drape */}
          <path d="M332 332C368 400 375 480 355 565" stroke="#BCC2A8" strokeWidth="1.5" strokeOpacity="0.65" />
          <path d="M312 334C330 410 335 485 315 565" stroke="#B5A486" strokeWidth="1.2" strokeOpacity="0.5" />
        </g>
      );

    case 'editorial-glam':
      return (
        <g>
          {/* Person under editorial spotlight halo with fan makeup brush */}
          <circle cx="300" cy="265" r="88" stroke="#B5A486" strokeWidth="1.2" strokeDasharray="4 6" strokeOpacity="0.6" />
          <path d="M225 565C232 475 256 430 300 430C344 430 368 475 375 565" fill="#2B362E" stroke={p.accent} strokeWidth="1.5" />
          <ellipse cx="300" cy="272" rx="48" ry="60" fill="#2F3C35" fillOpacity="0.7" stroke={p.secondary} strokeWidth="1.6" />
          <path d="M270 258Q282 252 292 258" stroke="#BCC2A8" strokeWidth="1.6" />
          <path d="M308 258Q318 252 330 258" stroke="#BCC2A8" strokeWidth="1.6" />
          <path d="M286 308Q300 316 314 308" stroke="#B5A486" strokeWidth="2" strokeLinecap="round" />
          {/* Fan Makeup Brush */}
          <path d="M372 340L435 405" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M342 325L380 315L372 348Z" fill="#BCC2A8" fillOpacity="0.65" stroke="#B5A486" strokeWidth="1.2" />
        </g>
      );

    case 'chamomile-mani':
      return (
        <g>
          {/* Graceful person's hands resting beside ceramic chamomile soak bowl */}
          {/* Left & Right Elegant Hands */}
          <path d="M185 310C192 248 212 215 224 215C235 215 234 252 232 276C236 232 250 198 262 198C272 198 270 245 266 274C274 235 288 210 298 212C308 214 302 258 295 286L282 370H195Z" fill="#2F3C35" fillOpacity="0.75" stroke={p.secondary} strokeWidth="1.5" />
          {/* Glossy almond nails */}
          <ellipse cx="224" cy="216" rx="5" ry="7" fill="#BCC2A8" />
          <ellipse cx="262" cy="199" rx="5" ry="7" fill="#BCC2A8" />
          <ellipse cx="297" cy="213" rx="5" ry="7" fill="#BCC2A8" />
          {/* Ceramic Chamomile Soak Bowl */}
          <path d="M210 415H410C410 478 368 525 310 525C252 525 210 478 210 415Z" fill={p.glow} stroke={p.secondary} strokeWidth="1.5" />
          <ellipse cx="310" cy="415" rx="100" ry="16" fill="#2B362E" stroke={p.accent} strokeWidth="1.2" />
          <g transform="translate(278, 412)">
            <circle cx="0" cy="0" r="5" fill="#B5A486" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse key={deg} cx="0" cy="-10" rx="3.5" ry="7" transform={`rotate(${deg})`} fill="#BCC2A8" />
            ))}
          </g>
        </g>
      );

    case 'travertine-pedi':
      return (
        <g>
          {/* Person's feet relaxing above mineral salt & basalt stone spa basin */}
          <path d="M225 220C222 285 215 335 232 372C242 392 268 392 272 365C275 332 268 280 268 220" fill="#2F3C35" fillOpacity="0.72" stroke={p.secondary} strokeWidth="1.5" />
          <path d="M320 220C320 280 315 332 318 365C322 392 348 392 358 372C375 335 368 285 365 220" fill="#2F3C35" fillOpacity="0.72" stroke={p.secondary} strokeWidth="1.5" />
          {/* Warm Travertine Mineral Basin & Basalt Stones */}
          <path d="M185 415H415C415 485 368 530 300 530C232 530 185 485 185 415Z" fill="#2B362E" stroke={p.accent} strokeWidth="1.6" />
          <ellipse cx="260" cy="448" rx="22" ry="12" fill="#2F3C35" stroke="#B5A486" strokeWidth="1.2" />
          <ellipse cx="338" cy="452" rx="24" ry="13" fill="#2F3C35" stroke="#B5A486" strokeWidth="1.2" />
        </g>
      );

    case 'neroli-body-ritual':
      return (
        <g>
          {/* Person reclining peacefully on spa massage bed with warm amber candle & botanical oil */}
          <path d="M170 435H430V470H170Z" fill="#2B362E" stroke={p.accent} strokeWidth="1.5" />
          {/* Reclining guest silhouette under linen drape */}
          <circle cx="215" cy="395" r="24" fill="#2F3C35" stroke={p.secondary} strokeWidth="1.5" />
          <path d="M242 405C285 380 355 385 415 415V435H242Z" fill="#2F3C35" fillOpacity="0.8" stroke={p.secondary} strokeWidth="1.5" />
          {/* Candlelight & Amber Oil Dropper */}
          <rect x="275" y="255" width="38" height="62" rx="8" fill="#B5A486" fillOpacity="0.25" stroke={p.secondary} strokeWidth="1.4" />
          <path d="M294 235C299 245 299 252 294 255C289 252 289 245 294 235Z" fill="#BCC2A8" />
        </g>
      );

    default:
      return null;
  }
}

/**
 * Dark-luxury SVG editorial artwork tailored to Obsidian (#2B362E), Deep Forest Green (#264233),
 * Sage (#2F3C35), Metallic Gold (#B5A486), and Champagne Gold (#BCC2A8).
 */
export function SalonArtwork({ variant = 'hero-sanctuary', className = '' }) {
  const isBeforeAfter = variant.startsWith('ba-');
  const p = DARK_PALETTES[variant] || DARK_PALETTES['hero-sanctuary'];
  const gradId = `grad-${variant}`;
  const glowId = `glow-${variant}`;

  const isServiceScene = [
    'atelier-cut',
    'mens-beard-ritual',
    'mens-grey-blend',
    'balayage-lumiere',
    'gua-sha-facial',
    'mens-charcoal-facial',
    'hydra-botanical',
    'bridal-couture',
    'editorial-glam',
    'chamomile-mani',
    'travertine-pedi',
    'neroli-body-ritual',
  ].includes(variant);

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <svg
        viewBox="0 0 600 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        {isBeforeAfter ? (
          renderBeforeAfterScene(variant)
        ) : (
          <>
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={p.bgFrom} />
                <stop offset="100%" stopColor={p.bgTo} />
              </linearGradient>
              <radialGradient id={glowId} cx="50%" cy="35%" r="55%">
                <stop offset="0%" stopColor={p.glow} stopOpacity="0.9" />
                <stop offset="100%" stopColor={p.glow} stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="600" height="720" fill={`url(#${gradId})`} />
            <rect width="600" height="720" fill={`url(#${glowId})`} />

            {/* Architectural Arched Mirror Frame */}
            <path
              d="M120 640V270C120 170.589 200.589 90 300 90C399.411 90 480 170.589 480 270V640"
              stroke={p.accent}
              strokeWidth="1.5"
              strokeOpacity="0.55"
            />
            <path
              d="M148 640V276C148 192.053 216.053 124 300 124C383.947 124 452 192.053 452 276V640"
              fill={p.glow}
              fillOpacity="0.35"
              stroke={p.secondary}
              strokeWidth="1"
              strokeOpacity="0.35"
            />

            {isServiceScene ? (
              renderServicePersonScene(variant, p)
            ) : (
              <g>
                {/* Stylist / Artisan Portrait Motif */}
                <circle cx="300" cy="275" r="82" fill={p.accent} fillOpacity="0.16" />
                <circle cx="300" cy="275" r="54" stroke={p.accent} strokeWidth="1.4" strokeOpacity="0.7" />
                <circle cx="300" cy="255" r="28" fill={p.glow} stroke={p.secondary} strokeWidth="1.5" />
                <path
                  d="M235 455C235 385 262 342 300 342C338 342 365 385 365 455"
                  fill={p.accent}
                  fillOpacity="0.22"
                  stroke={p.secondary}
                  strokeWidth="1.5"
                />
                <path d="M180 510C220 470 250 455 290 450" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M420 510C380 470 350 455 310 450" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
              </g>
            )}

            <circle cx="300" cy="90" r="4" fill={p.accent} />
            <line x1="200" y1="640" x2="400" y2="640" stroke={p.accent} strokeWidth="1" strokeOpacity="0.5" />
          </>
        )}
      </svg>
    </div>
  );
}
