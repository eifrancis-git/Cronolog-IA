const brainOutline =
  "M291 90C278 55 235 52 213 81C182 77 159 97 157 124C125 133 111 157 121 183C100 200 109 237 135 249C132 277 156 295 184 290C194 322 235 321 252 301C269 314 288 303 296 283C313 311 347 313 364 289C391 301 417 283 419 257C445 249 459 221 445 198C470 170 450 141 430 133C433 101 405 81 379 84C361 56 314 57 291 90Z";
const brainRight =
  "M291 90C314 57 361 56 379 84C405 81 433 101 430 133C450 141 470 170 445 198C459 221 445 249 419 257C417 283 391 301 364 289C347 313 313 311 296 283C281 259 300 234 289 211C278 189 300 173 292 151C285 132 300 116 291 90Z";
const star = "M0-18C3-6 6-3 18 0 6 3 3 6 0 18-3 6-6 3-18 0-6-3-3-6 0-18Z";

export function BrainArt() {
  return (
    <svg className="brain-art" viewBox="0 0 580 394" fill="none" aria-hidden="true">
      <defs>
        <pattern id="art-grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" stroke="#8e85af" strokeWidth="1" opacity=".28" />
        </pattern>
        <radialGradient id="art-grid-fade">
          <stop offset=".45" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="art-grid-mask">
          <ellipse cx="294" cy="191" rx="277" ry="191" fill="url(#art-grid-fade)" />
        </mask>
        <clipPath id="brain-clip">
          <path d={brainOutline} />
        </clipPath>
      </defs>
      <rect
        x="20"
        y="12"
        width="544"
        height="358"
        fill="url(#art-grid)"
        mask="url(#art-grid-mask)"
      />
      <ellipse
        cx="295"
        cy="181"
        rx="242"
        ry="112"
        transform="rotate(-20 295 181)"
        stroke="#b0a1c9"
        strokeWidth="1.3"
        strokeDasharray="5 8"
        opacity=".54"
      />
      <ellipse
        cx="294"
        cy="193"
        rx="224"
        ry="146"
        transform="rotate(14 294 193)"
        stroke="#777180"
        opacity=".46"
      />
      <path
        d="M36 114V91h23m461 224h27v-24M481 40h19m-9-9v18M57 295h16m-8-8v16"
        stroke="#8c849d"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="107" cy="80" r="3" fill="#38BDF8" />
      <circle cx="505" cy="110" r="4" fill="#A855F7" />
      <circle cx="149" cy="335" r="3" fill="#84CC16" />
      <circle cx="391" cy="345" r="4" fill="#FB923C" />
      <circle cx="537" cy="183" r="3" fill="#38BDF8" />
      <g transform="translate(476 68) scale(1.24)" fill="#FACC15">
        <path d={star} />
      </g>
      <g transform="translate(102 126) scale(.66)" fill="#FACC15">
        <path d={star} />
      </g>
      <g transform="translate(219 339) scale(.59)" fill="#FACC15">
        <path d={star} />
      </g>
      <g transform="translate(521 224) scale(.53)" fill="#FACC15">
        <path d={star} />
      </g>
      <g transform="rotate(-10 290 183)" strokeLinejoin="round" strokeLinecap="round">
        <path
          d={brainOutline}
          transform="translate(6 12)"
          fill="#A855F7"
          stroke="#A855F7"
          strokeWidth="22"
        />
        <path d={brainOutline} fill="#c38cfb" stroke="white" strokeWidth="25" />
        <g clipPath="url(#brain-clip)">
          <path d="M125 244q15 30 57 22 15 33 53 16 25 20 60-13v44H112Z" fill="#aa64ea" />
          <path
            d="M144 137q15-31 44-24 14-27 48-31 32-5 53 19l-8-46-117-9Z"
            fill="#ddaaff"
            opacity=".8"
          />
          <path d={brainRight} fill="#70d8ff" />
          <path d="M309 290q30 9 49-15 36 12 48-23 29-13 34-41l19 9-20 75-105 24Z" fill="#38BDF8" />
          <path
            d="M295 112q27-32 66-24 9 9 19 22 29-2 43 20l20-31-47-44-94 5Z"
            fill="#a1e8ff"
            opacity=".85"
          />
        </g>
        <g stroke="#191422" strokeWidth="5">
          <path d={brainOutline} />
          <path d="M291 90c9 26-6 42 1 61 8 22-14 38-3 60 11 23-8 48 7 72" />
          <path d="M214 81c-11 10-16 21-13 35m0 0c-20-7-38 3-43 17m43-17c12 2 19 9 23 19M122 182c15-17 37-19 51-8m0 0c9-16 30-22 46-12m-46 12c-5 12-2 24 7 31m-46 43c10-11 24-15 37-10m13 52c2-19 13-30 30-33m0 0c-5-16 1-31 17-37m-17 37c11-3 22 2 27 10m19-164c-13 6-18 26-10 40m0 0c10 14 8 28-1 40m1-40c-5 2-9 4-14 4m27 66c6-12 17-17 26-16m-37 104c7-9 8-19 4-29" />
          <path
            d="M291 115h29l16-17h14m-57 54h31l17-18h43m-93 45h26l19-18h35l20 19h28m-127 30h43l18-17h26m-84 44h21l21 20h39m-82 5h19l15 15h14m34-84h20l16 15h30m-50 19h-23l-13 13v17"
            strokeWidth="3.8"
          />
        </g>
        <g fill="#fff" stroke="#191422" strokeWidth="3.2">
          <circle cx="353" cy="98" r="5.5" />
          <circle cx="387" cy="134" r="5.5" />
          <circle cx="420" cy="180" r="5.5" />
          <circle cx="377" cy="257" r="5.5" />
          <circle cx="342" cy="277" r="5.5" />
          <circle cx="423" cy="208" r="5.5" />
          <circle cx="395" cy="227" r="5.5" />
        </g>
        <path
          d="m324 186-9 18h10l-4 13 17-21h-11l5-10Z"
          fill="#FACC15"
          stroke="#191422"
          strokeWidth="2.5"
        />
        <path d="M145 208c-2 9 2 15 8 19m81-24 7-5" stroke="#f0d9ff" strokeWidth="4" />
      </g>
      <g transform="translate(451 275) rotate(12)" strokeLinejoin="round" strokeLinecap="round">
        <rect x="-34" y="-32" width="76" height="73" rx="22" fill="#38BDF8" />
        <rect
          x="-34"
          y="-39"
          width="73"
          height="73"
          rx="21"
          fill="#84CC16"
          stroke="white"
          strokeWidth="6"
        />
        <rect x="-34" y="-39" width="73" height="73" rx="21" stroke="#16191b" strokeWidth="2" />
        <rect
          x="-13"
          y="-18"
          width="31"
          height="31"
          rx="5"
          fill="#1a2025"
          stroke="#1a2025"
          strokeWidth="2"
        />
        <path
          d="M-6-25v7m8-7v7m8-7v7M-6 14v7m8-7v7m8-7v7m-30-31h7m-7 8h7m-7 8h7m31-16h7m-7 8h7m-7 8h7"
          stroke="#1a2025"
          strokeWidth="2.4"
        />
        <path d="M-3-7h11V3H-3z" stroke="#d8fa9e" strokeWidth="1.8" />
      </g>
      <g transform="translate(107 258) rotate(-13)" strokeLinejoin="round">
        <rect
          x="-29"
          y="-17"
          width="58"
          height="38"
          rx="12"
          fill="#151517"
          stroke="white"
          strokeWidth="4"
        />
        <path
          d="m-9-5-7 7 7 7m18-14 7 7-7 7M3-7l-6 18"
          stroke="#c991fb"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function RobotArt() {
  return (
    <svg className="robot-art" viewBox="0 0 182 158" fill="none" aria-hidden="true">
      <ellipse cx="92" cy="86" rx="67" ry="57" fill="#e0f5ff" />
      <ellipse
        cx="91"
        cy="86"
        rx="75"
        ry="34"
        transform="rotate(-24 91 86)"
        stroke="#50b3de"
        strokeDasharray="3 4"
      />
      <g transform="translate(148 33) scale(.58)" fill="#FACC15" stroke="#111827" strokeWidth="2.4">
        <path d={star} />
      </g>
      <circle cx="25" cy="107" r="4" fill="#A855F7" />
      <circle cx="146" cy="112" r="3" fill="#38BDF8" />
      <g
        transform="rotate(-10 90 83)"
        stroke="#111827"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M91 53V36" />
        <circle cx="91" cy="33" r="6" fill="#FACC15" />
        <rect x="41" y="72" width="19" height="24" rx="8" fill="#c990fc" />
        <rect x="124" y="72" width="19" height="24" rx="8" fill="#c990fc" />
        <rect x="53" y="49" width="78" height="70" rx="21" fill="#b5dfff" />
        <rect x="51" y="48" width="78" height="66" rx="21" fill="white" />
        <rect x="62" y="61" width="56" height="38" rx="13" fill="#72d6ff" />
        <path d="M77 75v5m25-5v5m-17 7q5 5 10 0" strokeWidth="3.4" />
        <path d="M68 103h9" stroke="#38BDF8" />
      </g>
      <path
        d="M40 47h10m-5-5v10m86 79h12m-6-6v12"
        stroke="#111827"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TrendArt() {
  return (
    <svg className="trend-art" viewBox="0 0 146 122" fill="none" aria-hidden="true">
      <circle
        cx="90"
        cy="68"
        r="49"
        fill="#ffdf5b"
        stroke="#111827"
        strokeDasharray="2 5"
        opacity=".65"
      />
      <path d="M24 98h111M42 111V20" stroke="#111827" strokeOpacity=".25" strokeDasharray="3 4" />
      <path
        d="m33 94 30-29 20 13 37-44m-24 2 25-4-1 25"
        stroke="white"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m33 94 30-29 20 13 37-44m-24 2 25-4-1 25"
        stroke="#111827"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="63" cy="65" r="5.5" fill="#A855F7" stroke="#111827" strokeWidth="2" />
      <circle cx="83" cy="78" r="5.5" fill="#38BDF8" stroke="#111827" strokeWidth="2" />
      <g transform="translate(62 30) scale(.56)" fill="white" stroke="#111827" strokeWidth="2.5">
        <path d={star} />
      </g>
      <path d="M107 95h12m-6-6v12" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GlobeArt() {
  return (
    <svg className="globe-art" viewBox="0 0 140 120" fill="none" aria-hidden="true">
      <circle cx="71" cy="60" r="41" fill="#edf8d5" />
      <ellipse
        cx="71"
        cy="60"
        rx="60"
        ry="24"
        transform="rotate(-30 71 60)"
        stroke="#75a933"
        strokeDasharray="3 4"
      />
      <g transform="rotate(19 71 60)" stroke="#111827" strokeWidth="2">
        <circle cx="71" cy="60" r="33" fill="#cfec8b" />
        <ellipse cx="71" cy="60" rx="15" ry="33" />
        <path d="M38 60h66M44 42q27 15 54 0M44 78q27-15 54 0M71 27v66" />
        <circle cx="84" cy="49" r="5" fill="#38BDF8" />
        <circle cx="57" cy="70" r="5" fill="#A855F7" />
      </g>
      <path
        d="M24 25h12m-6-6v12m82 61h10m-5-5v10"
        stroke="#111827"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="115" cy="41" r="4" fill="#84CC16" />
    </svg>
  );
}

export function SparkArt() {
  return (
    <svg className="spark-art" viewBox="0 0 153 122" fill="none" aria-hidden="true">
      <ellipse
        cx="78"
        cy="60"
        rx="68"
        ry="35"
        transform="rotate(-22 78 60)"
        stroke="#A855F7"
        strokeDasharray="4 5"
      />
      <g transform="translate(76 60) scale(2.45)" strokeLinejoin="round">
        <path d={star} transform="translate(1.6 2.2)" fill="#A855F7" />
        <path d={star} fill="#d9b9fc" stroke="white" strokeWidth="3" />
        <path d={star} stroke="#111827" strokeWidth="1.1" />
      </g>
      <g transform="translate(125 26) scale(.65)" fill="#FACC15" stroke="#111827" strokeWidth="2">
        <path d={star} />
      </g>
      <g transform="translate(29 94) scale(.52)" fill="#38BDF8" stroke="#111827" strokeWidth="2.5">
        <path d={star} />
      </g>
      <circle cx="29" cy="36" r="3" fill="#A855F7" />
      <circle cx="120" cy="91" r="3" fill="#84CC16" />
    </svg>
  );
}
