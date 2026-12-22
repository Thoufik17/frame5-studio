// One small original drawing per service. White linework, orange marks the point of each.
const o = { fill: '#FF6B2C', stroke: 'none' }
const art = {
  1: <><path d="M14 16h92v34H14z" /><path d="M14 60h30v10H14zM48 60h40v10H48zM92 60h14v10H92z" /><path d="M54 24l18 9-18 9z" style={o} /><path d="M68 54v22" stroke="#FF6B2C" /></>,
  2: <><path d="M22 28h20l7-10h24l7 10h18v44H22z" /><circle cx="60" cy="49" r="15" /><circle cx="60" cy="49" r="6" style={o} /></>,
  3: <><path d="M36 10h48v70H36z" /><path d="M44 20h32v26H44z" style={o} /><path d="M44 56h32M44 63h24M44 70h14" /></>,
  4: <><path d="M14 20h44v50H14z" /><path d="M64 20h42v22H64zM64 48h42v22H64z" /><circle cx="36" cy="40" r="9" style={o} /><path d="M20 62l12-12 10 9 6-5 10 10" /></>,
  5: <><path d="M18 14h84v62H18zM18 34h84M18 55h84M46 14v62M74 14v62" /><path d="M46 34h28v21H46z" style={o} /></>,
  6: <><circle cx="60" cy="45" r="32" /><circle cx="60" cy="45" r="18" /><circle cx="60" cy="45" r="6" style={o} /><path d="M60 5v20M60 65v20M20 45h20M80 45h20" /></>,
  7: <><path d="M18 74h84" /><path d="M28 74V54h12v20M54 74V42h12v32" /><path d="M80 74V22h12v52z" style={o} /><path d="M24 40l26-14 14 4 16-16" /></>,
  8: <><path d="M20 16h80L68 50v24l-16 8V50z" /><circle cx="44" cy="26" r="3" /><circle cx="60" cy="30" r="3" /><circle cx="76" cy="25" r="3" /><circle cx="60" cy="62" r="5" style={o} /></>,
  9: <><path d="M14 16h92v60H14zM14 28h92" /><path d="M22 38h38v8H22z" style={o} /><path d="M22 54h30M22 62h24M68 38h30v28H68z" /></>,
  10: <><path d="M28 32h64l-6 46H34z" /><path d="M46 32v-6a14 14 0 0128 0v6" /><path d="M48 52l9 9 17-18" stroke="#FF6B2C" strokeWidth="4" /></>,
  11: <><path d="M46 10h28v18H46zM12 62h28v18H12zM46 62h28v18H46zM80 62h28v18H80z" /><path d="M60 28v34M26 62V46h68v16" /><path d="M50 14h20v10H50z" style={o} /></>,
  12: <><circle cx="24" cy="45" r="10" /><path d="M34 45h18M68 45h18" /><path d="M52 37h16v16H52z" style={o} /><circle cx="96" cy="45" r="10" /><path d="M96 33V20H24v13M20 28l4 6 4-6" /></>,
  13: <><circle cx="42" cy="32" r="12" /><path d="M20 72c2-30 42-30 44 0" /><path d="M72 30h34M72 46h34M72 62h22" /><circle cx="102" cy="62" r="5" style={o} /></>,
  14: <><path d="M14 22h92M14 46h92M14 70h92M34 8v74M84 8v74" opacity=".35" /><path d="M60 16c-13 0-21 9-21 20 0 14 21 36 21 36s21-22 21-36c0-11-8-20-21-20z" fill="#111" /><circle cx="60" cy="37" r="7" style={o} /></>,
  15: <><path d="M22 20h32v24H22zM22 50h32v24H22zM60 50h32v24H60z" /><path d="M68 12h32v24H68z" style={o} /><path d="M60 20h4M60 44h32" strokeDasharray="4 4" /></>,
}

export default function ServiceThumb({ n }) {
  return (
    <svg className="thumb" viewBox="0 0 120 90" fill="none" stroke="#d4d4d8" strokeWidth="1.6" aria-hidden="true">
      {art[n]}
    </svg>
  )
}
