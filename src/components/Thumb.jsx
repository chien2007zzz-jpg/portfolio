// Sáu hình minh họa riêng cho sáu dự án. Đây là đồ họa, không phải ảnh chụp sản phẩm.
const R = '#e01828', D = '#8f0a17', W = '#f5f5f5', G = '#3a3a3a', P = '#161616', M = '#8a8a8a'
const mv = (x, y) => ({ className: 'mv', style: { '--mx': `${x}px`, '--my': `${y}px` } })
const Line = ({ x, y, w, c = G, h = 6 }) => <rect x={x} y={y} width={w} height={h} fill={c} />
const Folder = ({ x, y, s = 1, c = R }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 4a4 4 0 0 1 4-4h14l6 7h24a4 4 0 0 1 4 4v25a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" fill={c} />
const Doc = ({ x, y, s = 1, c = W }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0h22l12 12v32H0z" fill={c} />
const T = ({ x, y, c = W, s = 14, w = 700, a, children }) => <text x={x} y={y} fill={c} fontSize={s} fontWeight={w} textAnchor={a} fontFamily="Manrope Variable, sans-serif">{children}</text>

const art = {
  // Cửa sổ quản lý tệp: thư mục, GhiChu.txt, TaiLieu, Thùng rác
  1: (
    <>
      <rect width="480" height="300" fill="#0b0b0b" />
      <path d="M300 0h180v300H200z" fill={D} opacity=".55" />
      <g {...mv(-4, -4)}>
        <rect x="56" y="44" width="330" height="212" fill={P} stroke={G} />
        <path d="M56 74h330M156 74v182" stroke={G} />
        <circle cx="72" cy="59" r="4" fill={R} /><circle cx="86" cy="59" r="4" fill={G} /><circle cx="100" cy="59" r="4" fill={G} />
        <Folder x={72} y={92} s={0.34} /><Line x={98} y={96} w={42} c={M} />
        <path d="M80 112v58M80 130h10M80 168h10" stroke={G} fill="none" />
        <Folder x={94} y={123} s={0.3} c={M} /><Line x={116} y={127} w={28} />
        <Folder x={94} y={161} s={0.3} c={M} /><Line x={116} y={165} w={20} />
        <Folder x={186} y={104} s={1.25} /><T x={218} y={178} a="middle">TaiLieu</T>
        <Doc x={296} y={102} s={1.22} /><path d="M304 122h16M304 131h24M304 140h20" stroke={M} strokeWidth="2.5" /><T x={318} y={178} a="middle">GhiChu.txt</T>
        <rect x="278" y="92" width="80" height="98" fill="none" stroke={R} strokeWidth="1.5" strokeDasharray="5 4" />
      </g>
      <g {...mv(8, 6)}>
        <rect x="372" y="172" width="72" height="84" fill={R} />
        <path d="M392 200h32l-3 38h-26zM388 195h40M402 195v-6h12v6M402 208v22M414 208v22" fill="none" stroke={W} strokeWidth="2.5" />
      </g>
    </>
  ),
  // Kính lúp soi các nguồn tài liệu, hai mặt + và −
  2: (
    <>
      <rect width="480" height="300" fill="#101010" />
      <rect width="240" height="300" fill={D} opacity=".7" />
      {[[40, 46], [40, 136], [40, 226], [330, 46], [330, 136], [330, 226]].map(([x, y], i) => (
        <g key={i} opacity={i % 3 === 1 ? 1 : 0.7}>
          <Doc x={x} y={y - 12} s={1.15} c={i < 3 ? W : '#cfcfcf'} />
          <Line x={x + 52} y={y - 4} w={58} c={i < 3 ? '#d98a90' : M} /><Line x={x + 52} y={y + 10} w={40} c={i < 3 ? '#b95059' : G} />
        </g>
      ))}
      <g {...mv(-14, 6)}>
        <path d="M283 193l58 58" stroke={W} strokeWidth="16" />
        <circle cx="240" cy="150" r="66" fill="#0b0b0b" stroke={W} strokeWidth="9" />
        <path d="M240 90v120" stroke={G} strokeWidth="2" />
        <path d="M194 150h32M210 134v32" stroke={W} strokeWidth="7" /><path d="M254 150h32" stroke={R} strokeWidth="7" />
      </g>
    </>
  ),
  // Ba cấp độ prompt: câu lệnh càng rõ, đầu ra càng đầy
  3: (
    <>
      <rect width="480" height="300" fill="#0b0b0b" />
      {[0, 1, 2].map((i) => {
        const y = 34 + i * 82
        const n = i + 1
        return (
          <g key={i} {...mv(i * 5, 0)}>
            <path d={`M32 ${y}h${110 + i * 46}v58h${-(98 + i * 46)}l-12 12z`} fill={[G, D, R][i]} />
            {Array.from({ length: n }, (_, k) => <Line key={k} x={48} y={y + 14 + k * 13} w={[60, 104 + 6 * k, 150 - 26 * k][i]} c={W} h={5} />)}
            <path d={`M${152 + i * 46} ${y + 29}H292`} stroke={M} strokeWidth="2" strokeDasharray="3 5" />
            <rect x="300" y={y} width="148" height="58" fill={P} stroke={i === 2 ? R : G} strokeWidth="1.5" />
            {Array.from({ length: n + 1 }, (_, k) => <Line key={k} x={314} y={y + 10 + k * 11} w={i === 0 ? 50 - 18 * k : 118 - ((k * 31) % 50)} c={i === 2 ? W : M} h={5} />)}
          </g>
        )
      })}
    </>
  ),
  // Năm thành viên, một tuần 07–13/04, trưởng nhóm màu đỏ
  4: (
    <>
      <rect width="480" height="300" fill="#0f0f0f" />
      {['07', '08', '09', '10', '11', '12', '13'].map((d, i) => (
        <g key={d}><path d={`M${128 + i * 47} 62v210`} stroke="#242424" /><T x={151 + i * 47} y={46} a="middle" c={M} s={15}>{d}</T></g>
      ))}
      <path d="M457 62v210" stroke="#242424" />
      <path d="M62 88v168" stroke={R} strokeWidth="2" />
      {[[0, 7, R], [0, 3, W], [2, 3, M], [3, 3, W], [5, 2, M]].map(([s, n, c], i) => {
        const y = 88 + i * 42
        return (
          <g key={i}>
            <circle cx="62" cy={y} r="16" fill={i ? '#0f0f0f' : R} stroke={i ? M : R} strokeWidth="2" />
            <circle cx="62" cy={y - 4} r="4.5" fill={i ? M : W} /><path d={`M53 ${y + 9}a9 8 0 0 1 18 0z`} fill={i ? M : W} />
            <g {...mv(i % 2 ? 8 : -5, 0)}><rect x={132 + s * 47} y={y - 9} width={n * 47 - 8} height="18" fill={c} /></g>
          </g>
        )
      })}
    </>
  ),
  // Trang trình chiếu về đô thị thông minh
  5: (
    <>
      <rect width="480" height="300" fill={D} />
      <path d="M0 210h480v90H0z" fill="#0b0b0b" />
      <path d="M240 236v22M196 282l44-28 44 28" stroke={M} strokeWidth="5" fill="none" />
      <rect x="66" y="34" width="348" height="204" fill="#0b0b0b" stroke={W} strokeWidth="4" />
      <g {...mv(0, -6)}>
        {[[92, 62, 40], [138, 104, 34], [178, 82, 46], [230, 128, 36], [272, 96, 44], [322, 70, 30], [358, 50, 34]].map(([x, h, w], i) => (
          <g key={x}>
            <rect x={x} y={214 - h} width={w} height={h} fill={[G, R, '#5a5a5a', W, D, '#5a5a5a', R][i]} />
            {[0, 1, 2].map((k) => k * 20 + 20 < h && <path key={k} d={`M${x + 8} ${228 - h + k * 20}h${w - 16}`} stroke="#0b0b0b" strokeWidth="5" strokeDasharray="6 5" />)}
          </g>
        ))}
      </g>
      <path d="M84 214h312" stroke={W} strokeWidth="2" />
      <path d="M112 128L155 88L201 108L248 62L294 92L337 118L375 72" fill="none" stroke={W} strokeWidth="1.5" strokeDasharray="4 4" />
      {[[112, 128], [155, 88], [201, 108], [248, 62], [294, 92], [337, 118], [375, 72]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.5" fill={R} stroke={W} strokeWidth="1.5" />)}
    </>
  ),
  // Khiên bảo vệ và bản kiểm chứng
  6: (
    <>
      <rect width="480" height="300" fill="#0b0b0b" />
      {[190, 150, 110].map((r, i) => <circle key={r} cx="300" cy="150" r={r} fill="none" stroke={R} strokeOpacity={0.18 + i * 0.14} strokeWidth="1.5" />)}
      <g {...mv(-8, 0)}>
        <rect x="58" y="52" width="176" height="196" fill={W} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="76" y={74 + i * 42} width="20" height="20" fill={i === 2 ? R : '#0b0b0b'} />
            <path d={i === 2 ? `M81 ${79 + i * 42}l10 10m0-10l-10 10` : `M80.5 ${84 + i * 42}l4 4.500 7-9`} stroke={W} strokeWidth="2.5" fill="none" />
            <Line x={108} y={76 + i * 42} w={104 - i * 9} c="#222" /><Line x={108} y={88 + i * 42} w={60 + i * 7} c="#b5b5b5" />
          </g>
        ))}
      </g>
      <g {...mv(8, -4)}>
        <path d="M300 66l78 28v58c0 46-32 76-78 94-46-18-78-48-78-94V94z" fill={R} />
        <path d="M300 66l78 28v58c0 46-32 76-78 94z" fill="#b00f1d" />
        <path d="M266 154l26 27 44-54" stroke={W} strokeWidth="13" fill="none" />
      </g>
    </>
  ),
}

export default function Thumb({ id }) {
  return <svg viewBox="0 0 480 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">{art[id]}</svg>
}
