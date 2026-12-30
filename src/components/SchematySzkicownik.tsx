import { useId, type CSSProperties, type ReactNode } from 'react';
import { GRZYBY } from '@/lib/grzyby';
import { GATUNKI, uklad } from '@/lib/ptaki';
import { etapySzkicu, liniatura, podzialka, rozlozStrone, type Blok, type Miejsce, type Tempo } from '@/lib/szkicownik';
import { archetyp, okazy } from '@/lib/gatunek';
import { Jaszczurka } from './SchematyGady';
import { Naparstnica } from './SchematyGatunek';
import { Grzyb } from './SchematyGrzyby';
import { Ptak } from './SchematyPtaki';
import { Tekst } from './rysunek';

/**
 * Drawings for module B8 (field sketchbook): the same kestrel in 30 seconds,
 * 2 and 10 minutes, a sketchbook page and how it is laid out, lettering
 * between guide lines, a small map with its scale and a block of field data.
 */

const z = (v: number) => Math.round(v * 10) / 10;
const OLOWEK = '#5c574c';
export const PAPIER = '#fbf8f0';

/** A kestrel sketched in the time given: gesture only, then shapes, then everything. */
export function SzkicNaCzas({ x, y, L, tempo }: { x: number; y: number; L: number; tempo: Tempo }) {
  const g = GATUNKI.pustulka;
  const etapy = etapySzkicu(tempo);
  const u = uklad(g, x, y, L, 62);
  if (etapy.length === 1) {
    // 30 seconds: one line through head, body and tail, and the angle of the perch
    return (
      <g fill="none" stroke={OLOWEK} strokeWidth={1.3} strokeLinecap="round">
        <path d={`M${u.dziob.x},${u.dziob.y} Q${u.glowa.cx},${z(u.glowa.cy - u.glowa.r)} ${u.tulow.cx},${u.tulow.cy} T${u.ogonKoniec.x},${u.ogonKoniec.y}`} />
        <circle cx={u.glowa.cx} cy={u.glowa.cy} r={u.glowa.r} strokeWidth={0.9} />
        <path d={`M${z(x - L * 0.7)},${z(u.stopy ? u.stopy.y + 3 : y + L)} L${z(x + L * 0.8)},${z(u.stopy ? u.stopy.y : y + L)}`} />
      </g>
    );
  }
  return <Ptak g={g} x={x} y={y} L={L} postawa={62} upierzenie={etapy.length === 2 ? 'szkic' : 'samiec'} owale={etapy.length === 2} />;
}

function TrzyTempa() {
  const tempa: [Tempo, string, string][] = [
    [30, '30 sekund', 'gest i kierunek'],
    [120, '2 minuty', 'owale i sylwetka'],
    [600, '10 minut', 'szczegół, kolor, notatka'],
  ];
  return (
    <svg viewBox="0 0 640 290" role="img" aria-labelledby="sch-trzy-tempa-t" className="sch--papier">
      <title id="sch-trzy-tempa-t">
        Ta sama pustułka narysowana w trzech tempach: w 30 sekund jedna linia przez głowę, tułów i ogon oraz kółko głowy, w 2 minuty owale i sylwetka, w 10 minut pełny rysunek z kolorem i notatką.
      </title>
      {tempa.map(([t, a, b], i) => {
        const x = 110 + i * 210;
        return (
          <g key={t}>
            <SzkicNaCzas x={x} y={115} L={78} tempo={t} />
            {t === 600 && (
              <g>
                <Tekst x={x - 52} y={60} kotwica="end">
                  ♂, 9:40
                </Tekst>
                <Tekst x={x - 52} y={76} kotwica="end">
                  z drutu
                </Tekst>
              </g>
            )}
            <Tekst x={x} y={252} klasa="sch__tekst--duzy">
              {a}
            </Tekst>
            <Tekst x={x} y={274}>
              {b}
            </Tekst>
          </g>
        );
      })}
    </svg>
  );
}

export const BLOKI: Record<string, Blok & { nazwa: string }> = {
  naglowek: { id: 'naglowek', rola: 'naglowek', h: 36, nazwa: 'nagłówek' },
  szkic: { id: 'szkic', rola: 'glowny', nazwa: 'główny szkic' },
  mapka: { id: 'mapka', rola: 'glowny', nazwa: 'mapka' },
  detal: { id: 'detal', rola: 'boczny', nazwa: 'detal' },
  pasek: { id: 'pasek', rola: 'boczny', nazwa: 'kolory' },
  notatki: { id: 'notatki', rola: 'stopka', h: 64, nazwa: 'notatki' },
};

type Ramka = { x: number; y: number; w: number; h: number };

/** What a page is about: its subject drawn in its own frame, the detail to enlarge, the header, notes and colours. */
export const TEMATY = {
  pustulka: {
    bbox: [-90, -77, 190, 199],
    fokus: [26, -52, 52],
    fokus2: [-30, 70, 40],
    rysuj: () => <SzkicNaCzas x={0} y={0} L={100} tempo={600} />,
    naglowek: ['27 XII, Puszcza Kampinoska', '−2°C, mgła, bezwietrznie, 9:30–11:00'],
    notatki: ['♂, poluje z drutu, zawisa', 'ogon szary z czarnym pasem'],
    kolory: ['#a35a2e', '#c9864a', '#8c939c', '#3f2c22', '#e8b52a'],
  },
  muchomor: {
    bbox: [-56, -96, 112, 100],
    fokus: [0, -70, 44],
    fokus2: [0, -14, 26],
    rysuj: () => (
      <g>
        <path d="M-56,1 Q0,-4 56,1" fill="none" stroke="#7f9f5c" strokeWidth={1.4} strokeLinecap="round" />
        <Grzyb g={GRZYBY.muchomor} x={0} ziemia={0} R={50} grzybnia={false} />
      </g>
    ),
    naglowek: ['3 X, Las Bielański', '12°C, po deszczu, 15:00–16:30'],
    notatki: ['pod brzozą, grupa 5 owocników', 'kapelusz 11 cm, łatki białe'],
    kolory: ['#c8321f', '#e8643a', '#f4efe2', '#e9d9a6', '#7f9f5c'],
  },
  jaszczurka: {
    bbox: [-12, -125, 193, 144],
    fokus: [20, -13, 34],
    fokus2: [100, -62, 36],
    rysuj: () => (
      <g transform="rotate(-32)">
        <Jaszczurka x={0} y={0} L={200} fala={0.035} faza={0.9} />
      </g>
    ),
    naglowek: ['14 V, Biebrza, wydma', '22°C, słońce, 11:00–12:00'],
    notatki: ['wygrzewa się na pniu, ucieka', 'samiec, boki zielonkawe'],
    kolory: ['#6b5a3a', '#8f7a4c', '#5f7d3a', '#c7b48a', '#2f2a20'],
  },
} as const;
export type Temat = keyof typeof TEMATY;

/** A block's kind: 'detal2' is a second detail. */
const rodzaj = (id: string) => id.replace(/\d+$/, '');
const nazwa = (m: { id: string; rola: string }) => (rodzaj(m.id) === 'szkic' && m.rola === 'boczny' ? 'szkic' : BLOKI[rodzaj(m.id)].nazwa);

/** The subject fitted into a frame, centred, with a little air around it. */
function Wpasuj({ r, temat, zapas = 0.9 }: { r: Ramka; temat: Temat; zapas?: number }) {
  const t = TEMATY[temat];
  const [bx, by, bw, bh] = t.bbox;
  const s = z(Math.min(r.w / bw, r.h / bh) * zapas * 1000) / 1000;
  const tx = z(r.x + r.w / 2 - (bx + bw / 2) * s);
  const ty = z(r.y + r.h / 2 - (by + bh / 2) * s);
  return <g transform={`translate(${tx} ${ty}) scale(${s})`}>{t.rysuj()}</g>;
}

/** The detail: the part named in the subject's focus, enlarged inside a circle. */
function Powiekszenie({ r, temat, id, drugi = false }: { r: Ramka; temat: Temat; id: string; drugi?: boolean }) {
  const t = TEMATY[temat];
  const [fx, fy, fr] = drugi ? t.fokus2 : t.fokus;
  const R = z(Math.min(r.w, r.h) / 2 - 3);
  const cx = z(r.x + r.w / 2);
  const cy = z(r.y + r.h / 2);
  const s = z((R / fr) * 1000) / 1000;
  return (
    <g>
      <clipPath id={id}>
        <circle cx={cx} cy={cy} r={R} />
      </clipPath>
      <circle cx={cx} cy={cy} r={R} fill="#ffffff" />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${z(cx - fx * s)} ${z(cy - fy * s)}) scale(${s})`}>{t.rysuj()}</g>
      </g>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#9c978c" />
    </g>
  );
}

/**
 * One sketchbook page about one subject, laid out on the page grid: header
 * on top, the main sketch on the left, details and colours in the column on
 * the right, notes along the bottom.
 */
export function Strona({
  x,
  y,
  szer,
  wys,
  bloki = [],
  temat = 'pustulka',
  etykiety = true,
  margines = 14,
  odstep = 10,
  miejsca: wlasne,
  ramka = '#9c978c',
}: {
  x: number;
  y: number;
  szer: number;
  wys: number;
  bloki?: string[];
  temat?: Temat;
  etykiety?: boolean;
  margines?: number;
  odstep?: number;
  /** blocks placed by hand instead of on the grid, to show a page done wrong */
  miejsca?: Miejsce[];
  ramka?: string;
}) {
  const t = TEMATY[temat];
  const miejsca = wlasne ?? rozlozStrone(bloki.map((b) => ({ ...BLOKI[rodzaj(b)], id: b })), szer, wys, margines, odstep);
  const id = `pow${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={`${id}-k`}>
        <rect width={szer} height={wys} />
      </clipPath>
      <rect width={szer} height={wys} fill={PAPIER} />
      <g clipPath={`url(#${id}-k)`}>
      {miejsca.map((m, i) => (
        <g key={`${m.id}-${i}`}>
          {rodzaj(m.id) === 'naglowek' && (
            <g>
              <text x={m.x} y={m.y + 16} className="sch__tekst sch__tekst--duzy" style={{ fontSize: 15 }}>
                {t.naglowek[0]}
              </text>
              <Tekst x={m.x} y={m.y + 31} kotwica="start">
                {t.naglowek[1]}
              </Tekst>
              <path d={`M${m.x},${m.y + m.h + 4} L${m.x + m.w},${m.y + m.h + 4}`} stroke="#d8cfb8" />
            </g>
          )}
          {rodzaj(m.id) === 'szkic' && <Wpasuj r={m} temat={temat} />}
          {rodzaj(m.id) === 'detal' && <Powiekszenie r={m} temat={temat} id={`${id}-${i}`} drugi={m.id === 'detal2'} />}
          {rodzaj(m.id) === 'notatki' && (
            <g>
              {[0, 1, 2, 3].map((k) => (
                <path key={k} d={`M${m.x},${z(m.y + 15 + k * 15)} L${z(m.x + m.w)},${z(m.y + 15 + k * 15)}`} stroke="#e4dcc8" />
              ))}
              {t.notatki.map((n, k) => (
                <text key={n} x={m.x + 2} y={z(m.y + 12 + k * 15)} className="sch__tekst sch__tekst--kursywa" style={{ fontSize: 11 }}>
                  {n}
                </text>
              ))}
            </g>
          )}
          {rodzaj(m.id) === 'mapka' && <Mapka x={m.x} y={m.y} szer={m.w} wys={m.h} maly={m.w < 200} />}
          {rodzaj(m.id) === 'pasek' && (
            <g>
              {t.kolory.map((k, j) => {
                const w = (m.w - 4 * 4) / 5;
                const h = Math.min(m.h - 16, w * 1.6);
                const y0 = z(m.y + (m.h - h - 14) / 2);
                return (
                  <g key={k}>
                    <rect x={z(m.x + j * (w + 4))} y={y0} width={z(w)} height={z(h)} fill={k} stroke="#9c978c" strokeWidth={0.5} />
                    <Tekst x={z(m.x + j * (w + 4) + w / 2)} y={z(y0 + h + 12)}>
                      {String(j + 1)}
                    </Tekst>
                  </g>
                );
              })}
            </g>
          )}
          {etykiety && <rect x={m.x - 3} y={m.y - 3} width={m.w + 6} height={m.h + 6} fill="none" className="sch__pomoc" />}
          {etykiety && rodzaj(m.id) !== 'naglowek' && (
            <g>
              <rect x={z(m.x + m.w + 3 - nazwa(m).length * 5.4 - 10)} y={m.y - 3} width={z(nazwa(m).length * 5.4 + 10)} height={13} fill="#b8962e" />
              <text x={m.x + m.w - 2} y={m.y + 7} textAnchor="end" className="sch__tekst" style={{ fontSize: 9, fill: '#ffffff' }}>
                {nazwa(m)}
              </text>
            </g>
          )}
        </g>
      ))}
      </g>
      <rect width={szer} height={wys} fill="none" stroke={ramka} strokeWidth={ramka === '#9c978c' ? 1 : 2.5} />
    </g>
  );
}

function UkladStrony() {
  return (
    <svg viewBox="0 0 640 380" role="img" aria-labelledby="sch-uklad-strony-t" className="sch--papier">
      <title id="sch-uklad-strony-t">
        Rozkładówka szkicownika: na lewej stronie nagłówek z datą, miejscem i pogodą, duży szkic pustułki, detal w kółku i notatki; na prawej mapka trasy, pasek kolorów i kolejne notatki. Ramki pokazują bloki strony.
      </title>
      <Strona x={20} y={14} szer={296} wys={352} bloki={['naglowek', 'szkic', 'detal', 'pasek', 'notatki']} />
      <Strona x={324} y={14} szer={296} wys={352} bloki={['naglowek', 'mapka', 'szkic', 'notatki']} temat="muchomor" />
    </svg>
  );
}

const ZLE = '#b0412e';
const DOBRZE = '#55703c';

/** Four ready layouts on the one grid, each for a different kind of day. */
function UkladyStrony() {
  const wzory: [Temat, string[], string, string][] = [
    ['pustulka', ['naglowek', 'szkic', 'notatki'], 'jeden okaz', 'mało czasu'],
    ['muchomor', ['naglowek', 'szkic', 'detal', 'detal2', 'notatki'], 'okaz i detale', 'ciekawa budowa'],
    ['pustulka', ['naglowek', 'mapka', 'szkic', 'notatki'], 'spacer z mapką', 'trasa i siedlisko'],
    ['jaszczurka', ['naglowek', 'szkic', 'detal', 'pasek', 'notatki'], 'studium koloru', 'kolor ważny jak kształt'],
  ];
  return (
    <svg viewBox="0 0 640 236" role="img" aria-labelledby="sch-uklady-strony-t" className="sch--papier">
      <title id="sch-uklady-strony-t">
        Cztery gotowe układy strony na tej samej siatce: jeden okaz z notatkami, gdy jest mało czasu; okaz z dwoma detalami, gdy budowa jest ciekawa; mapka trasy ze szkicem na spacer; szkic z detalem i paskiem kolorów, gdy kolor jest tak samo ważny jak kształt.
      </title>
      {wzory.map(([t, b, n, kiedy], i) => (
        <g key={n}>
          <g transform={`translate(${20 + i * 152} 10) scale(0.47)`}>
            <Strona x={0} y={0} szer={296} wys={340} bloki={b} temat={t} etykiety={false} />
          </g>
          <Tekst x={z(20 + i * 152 + 69.6)} y={196} klasa="sch__tekst--duzy">
            {n}
          </Tekst>
          <Tekst x={z(20 + i * 152 + 69.6)} y={218}>
            {kiedy}
          </Tekst>
        </g>
      ))}
    </svg>
  );
}

/** The order the eye reads a page in: header, main sketch, the side column, notes. */
function HierarchiaStrony() {
  const S = { x: 40, y: 14, szer: 296, wys: 352 };
  const bloki = ['naglowek', 'szkic', 'detal', 'pasek', 'notatki'];
  const m = rozlozStrone(bloki.map((b) => BLOKI[b]), S.szer, S.wys);
  // each block's frame; its number sits on the top-right corner, where the page is empty
  const rog = (id: string) => {
    const b = m.find((k) => k.id === id)!;
    return { x: S.x + b.x, y: S.y + b.y, w: b.w, h: b.h, nx: S.x + b.x + b.w, ny: S.y + b.y };
  };
  const kolejnosc: [string, string, string][] = [
    ['naglowek', 'nagłówek', 'gdzie i kiedy'],
    ['szkic', 'główny szkic', 'co widzisz, największe'],
    ['detal', 'detal', 'z bliska, przy szkicu'],
    ['pasek', 'kolory', 'próbki farb'],
    ['notatki', 'notatki', 'co jeszcze, na końcu'],
  ];
  const p = kolejnosc.map(([id]) => rog(id));
  return (
    <svg viewBox="0 0 640 380" role="img" aria-labelledby="sch-hierarchia-strony-t" className="sch--papier">
      <title id="sch-hierarchia-strony-t">
        Kolejność czytania strony: oko idzie od nagłówka do dużego szkicu, potem do detalu i kolorów w prawej kolumnie, a na końcu do notatek na dole. Przerywana linia z numerami 1 do 5 pokazuje tę drogę.
      </title>
      <Strona x={S.x} y={S.y} szer={S.szer} wys={S.wys} bloki={bloki} etykiety={false} />
      {p.map((q, i) => (
        <rect key={i} x={q.x - 3} y={q.y - 3} width={q.w + 6} height={q.h + 6} fill="#b8962e" fillOpacity={0.08} stroke="#b8962e" strokeWidth={1.2} />
      ))}
      <path d={`M${p.map((q) => `${q.nx},${q.ny}`).join(' L')}`} fill="none" stroke="#b8962e" strokeWidth={1.6} strokeDasharray="5 4" opacity={0.8} />
      {p.map((q, i) => (
        <g key={i}>
          <circle cx={q.nx} cy={q.ny} r={11} fill="#b8962e" stroke="#ffffff" strokeWidth={2} />
          <text x={q.nx} y={q.ny + 4} textAnchor="middle" style={{ fontSize: 12, fill: '#ffffff', fontFamily: 'var(--in-font-ui)' }}>
            {String(i + 1)}
          </text>
        </g>
      ))}
      {kolejnosc.map(([id, n, o], i) => (
        <g key={id}>
          <circle cx={384} cy={80 + i * 56} r={11} fill="#b8962e" />
          <text x={384} y={84 + i * 56} textAnchor="middle" style={{ fontSize: 12, fill: '#ffffff', fontFamily: 'var(--in-font-ui)' }}>
            {String(i + 1)}
          </text>
          <Tekst x={404} y={78 + i * 56} kotwica="start" klasa="sch__tekst--akcent">
            {n}
          </Tekst>
          <Tekst x={404} y={95 + i * 56} kotwica="start">
            {o}
          </Tekst>
        </g>
      ))}
    </svg>
  );
}

/** A dimension between two points, in the construction colour. */
function Wymiar({ x1, y1, x2, y2, tekst, strona = 'gora' }: { x1: number; y1: number; x2: number; y2: number; tekst: string; strona?: 'gora' | 'prawo' }) {
  return (
    <g stroke="#b8962e" strokeWidth={1.2}>
      <path d={`M${x1},${y1} L${x2},${y2}`} />
      <path d={x1 === x2 ? `M${x1 - 4},${y1} l8,0 M${x2 - 4},${y2} l8,0` : `M${x1},${y1 - 4} l0,8 M${x2},${y2 - 4} l0,8`} />
      <text x={strona === 'prawo' ? x1 + 7 : z((x1 + x2) / 2)} y={strona === 'prawo' ? z((y1 + y2) / 2 + 4) : y1 - 7} textAnchor={strona === 'prawo' ? 'start' : 'middle'} stroke="none" style={{ fontSize: 10, fill: '#8a6d1e', fontFamily: 'var(--in-font-ui)' }}>
        {tekst}
      </text>
    </g>
  );
}

/** The same page squeezed to the edges and with room to breathe. */
function PusteMiejsce() {
  const bloki = ['naglowek', 'szkic', 'detal', 'pasek', 'notatki'];
  const ciasno = rozlozStrone(bloki.map((b) => BLOKI[b]), 270, 320, 3, 2);
  const luzno = rozlozStrone(bloki.map((b) => BLOKI[b]), 270, 320, 22, 14);
  const sz = luzno.find((b) => b.id === 'szkic')!;
  const de = luzno.find((b) => b.id === 'detal')!;
  return (
    <svg viewBox="0 0 640 380" role="img" aria-labelledby="sch-puste-miejsce-t" className="sch--papier">
      <title id="sch-puste-miejsce-t">
        Ta sama strona dwa razy. Po lewej bloki dotykają brzegów i siebie nawzajem, więc strona wygląda na zatłoczoną. Po prawej jest margines 22 i odstęp 14 między blokami, a szkic ma wokół siebie wolne miejsce.
      </title>
      <Strona x={30} y={14} szer={270} wys={320} miejsca={ciasno} etykiety={false} ramka={ZLE} />
      <Strona x={340} y={14} szer={270} wys={320} miejsca={luzno} etykiety={false} ramka={DOBRZE} />
      <Wymiar x1={340} y1={30} x2={362} y2={30} tekst="margines" />
      <Wymiar x1={z(340 + sz.x + sz.w)} y1={z(14 + sz.y + 40)} x2={z(340 + de.x)} y2={z(14 + sz.y + 40)} tekst="odstęp" />
      <Tekst x={165} y={356} klasa="sch__tekst--duzy">
        za ciasno
      </Tekst>
      <Tekst x={475} y={356} klasa="sch__tekst--duzy">
        z oddechem
      </Tekst>
      <Tekst x={165} y={374}>
        bloki dotykają brzegów i siebie
      </Tekst>
      <Tekst x={475} y={374}>
        margines i ten sam odstęp wszędzie
      </Tekst>
    </svg>
  );
}

/** Four common mistakes next to the page done right. */
function BledyStrony() {
  const W = 296;
  const H = 340;
  const B = (id: string, rola: Miejsce['rola']) => ({ ...BLOKI[rodzaj(id)], id, rola });
  const strony: [Miejsce[], string, boolean][] = [
    [
      [
        { id: 'naglowek', rola: 'naglowek', x: 14, y: 14, w: 268, h: 36 },
        { id: 'szkic', rola: 'glowny', x: 120, y: 70, w: 230, h: 220 },
        { id: 'notatki', rola: 'stopka', x: 14, y: 262, w: 100, h: 64 },
      ],
      'okaz ucięty brzegiem',
      false,
    ],
    [rozlozStrone([B('naglowek', 'naglowek'), B('detal', 'glowny'), B('szkic', 'boczny'), B('notatki', 'stopka')], W, H), 'detal większy niż okaz', false],
    [rozlozStrone([B('szkic', 'glowny'), B('detal', 'boczny'), B('notatki', 'stopka')], W, H), 'bez daty i miejsca', false],
    [
      [
        { id: 'naglowek', rola: 'naglowek', x: 30, y: 20, w: 200, h: 36 },
        { id: 'detal', rola: 'boczny', x: 200, y: 64, w: 80, h: 80 },
        { id: 'szkic', rola: 'glowny', x: 8, y: 92, w: 150, h: 150 },
        { id: 'pasek', rola: 'boczny', x: 170, y: 190, w: 110, h: 50 },
        { id: 'notatki', rola: 'stopka', x: 60, y: 262, w: 140, h: 64 },
      ],
      'bloki rozrzucone',
      false,
    ],
    [rozlozStrone(['naglowek', 'szkic', 'detal', 'pasek', 'notatki'].map((b) => BLOKI[b]), W, H), 'tak jest dobrze', true],
  ];
  return (
    <svg viewBox="0 0 640 230" role="img" aria-labelledby="sch-bledy-strony-t" className="sch--papier">
      <title id="sch-bledy-strony-t">
        Cztery typowe błędy na stronie szkicownika i poprawna strona obok: okaz ucięty brzegiem kartki, detal większy niż sam okaz, strona bez daty i miejsca, bloki rozrzucone bez siatki. Piąta strona ma nagłówek, duży szkic, detal i kolory w kolumnie oraz notatki na dole.
      </title>
      {strony.map(([m, n, ok], i) => {
        const x = 12 + i * 125;
        return (
          <g key={n}>
            <g transform={`translate(${x} 12) scale(0.39)`}>
              <Strona x={0} y={0} szer={W} wys={H} miejsca={m} etykiety={false} ramka={ok ? DOBRZE : ZLE} temat="pustulka" />
            </g>
            <circle cx={x + 108} cy={20} r={10} fill={ok ? DOBRZE : ZLE} />
            <path d={ok ? `M${x + 103},20 l4,4 l7,-8` : `M${x + 104},16 l8,8 M${x + 112},16 l-8,8`} stroke="#ffffff" strokeWidth={2} fill="none" strokeLinecap="round" />
            <Tekst x={z(x + 57.7)} y={162} klasa={ok ? 'sch__tekst--akcent' : undefined}>
              {n}
            </Tekst>
          </g>
        );
      })}
    </svg>
  );
}

/** A small route map: a forest edge, a stream, the path, observation points, north and scale. */
export function Mapka({ x, y, szer, wys, pxNaMetr = 0.12, maly = false }: { x: number; y: number; szer: number; wys: number; pxNaMetr?: number; maly?: boolean }) {
  const s = podzialka(pxNaMetr, szer * 0.4);
  const P = (u: number, v: number) => `${z(x + u * szer)},${z(y + v * wys)}`;
  return (
    <g>
      <rect x={x} y={y} width={szer} height={wys} fill="#ffffff" stroke="#9c978c" />
      {/* forest: a scalloped edge with small tree marks */}
      <path d={`M${P(0, 0.55)} Q${P(0.15, 0.4)} ${P(0.3, 0.5)} Q${P(0.45, 0.38)} ${P(0.55, 0.2)} Q${P(0.6, 0.05)} ${P(0.7, 0)} L${P(0, 0)}Z`} fill="#dfe6cf" stroke="#7d8a48" strokeWidth={0.8} />
      {[0.1, 0.25, 0.4, 0.18, 0.33, 0.5].map((u, i) => (
        <circle key={i} cx={z(x + u * szer)} cy={z(y + (i < 3 ? 0.15 : 0.3) * wys)} r={maly ? 2 : 3.5} fill="none" stroke="#7d8a48" strokeWidth={0.8} />
      ))}
      <path d={`M${P(0.62, 1)} C${P(0.7, 0.7)} ${P(0.55, 0.5)} ${P(0.8, 0.3)} S${P(0.9, 0.05)} ${P(1, 0)}`} fill="none" stroke="#6f9bb8" strokeWidth={maly ? 2 : 3} />
      <path d={`M${P(0.05, 0.95)} C${P(0.3, 0.8)} ${P(0.45, 0.75)} ${P(0.6, 0.62)} S${P(0.85, 0.45)} ${P(0.95, 0.4)}`} fill="none" stroke="#7a4a2a" strokeWidth={maly ? 1 : 1.4} strokeDasharray="4 3" />
      {(
        [
          [0.3, 0.8, '1'],
          [0.62, 0.62, '2'],
          [0.92, 0.42, '3'],
        ] as const
      ).map(([u, v, n]) => (
        <g key={n}>
          <circle cx={z(x + u * szer)} cy={z(y + v * wys)} r={maly ? 4 : 7} fill="#c8321f" />
          <text x={z(x + u * szer)} y={z(y + v * wys + (maly ? 2.5 : 4))} textAnchor="middle" style={{ fontSize: maly ? 6 : 10, fill: '#ffffff', fontFamily: 'var(--in-font-ui)' }}>
            {n}
          </text>
        </g>
      ))}
      <g transform={`translate(${z(x + szer - (maly ? 12 : 22))} ${z(y + wys - (maly ? 22 : 40))})`}>
        <path d={maly ? 'M0,-8 L4,4 L0,1 L-4,4Z' : 'M0,-14 L7,8 L0,3 L-7,8Z'} fill="#2b2420" />
        <text y={maly ? -10 : -18} textAnchor="middle" style={{ fontSize: maly ? 7 : 11, fontFamily: 'var(--in-font-ui)' }}>
          N
        </text>
      </g>
      <g transform={`translate(${z(x + 8)} ${z(y + wys - 8)})`}>
        <path d={`M0,0 L${s.px},0 M0,-3 L0,3 M${s.px},-3 L${s.px},3 M${z(s.px / 2)},-2 L${z(s.px / 2)},2`} stroke="#2b2420" strokeWidth={1} fill="none" />
        <text x={z(s.px / 2)} y={-5} textAnchor="middle" style={{ fontSize: maly ? 6 : 10, fontFamily: 'var(--in-font-ui)' }}>
          {s.etykieta}
        </text>
      </g>
    </g>
  );
}

function MapkaTrasy() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-labelledby="sch-mapka-trasy-t" className="sch--papier">
      <title id="sch-mapka-trasy-t">
        Mapka trasy w szkicowniku: skraj lasu z kółkami drzew, strumień, przerywana ścieżka i trzy czerwone punkty obserwacji z numerami, strzałka północy i podziałka. Obok legenda: co zobaczono w punktach 1, 2 i 3.
      </title>
      <Mapka x={30} y={20} szer={360} wys={260} />
      {(
        [
          ['1', '9:40 pustułka na drucie'],
          ['2', '10:15 muchomory pod brzozą'],
          ['3', '10:50 ślady sarny w błocie'],
        ] as const
      ).map(([n, t], i) => (
        <g key={n}>
          <circle cx={420} cy={70 + i * 40} r={8} fill="#c8321f" />
          <text x={420} y={74 + i * 40} textAnchor="middle" style={{ fontSize: 10, fill: '#ffffff', fontFamily: 'var(--in-font-ui)' }}>
            {n}
          </text>
          <Tekst x={436} y={74 + i * 40} kotwica="start">
            {t}
          </Tekst>
        </g>
      ))}
      <path d="M420,200 L450,200" stroke="#7a4a2a" strokeWidth={1.4} strokeDasharray="4 3" />
      <Tekst x={460} y={204} kotwica="start">
        trasa
      </Tekst>
      <path d="M420,225 L450,225" stroke="#6f9bb8" strokeWidth={3} />
      <Tekst x={460} y={229} kotwica="start">
        strumień
      </Tekst>
    </svg>
  );
}

/** One line of lettering between its guide lines. */
export function Liniatura({ x, y, szer, wysX, tekst, kursywa = false, rozstaw = 0 }: { x: number; y: number; szer: number; wysX: number; tekst: string; kursywa?: boolean; rozstaw?: number }) {
  const l = liniatura(y, wysX);
  return (
    <g>
      {[l.wydluzenia, l.x, l.bazowa, l.dolne].map((ly, i) => (
        <path key={i} d={`M${x},${ly} L${x + szer},${ly}`} stroke={i === 2 ? '#b8962e' : '#d8cfb8'} strokeWidth={i === 2 ? 1 : 0.7} />
      ))}
      {kursywa &&
        Array.from({ length: Math.floor(szer / 40) }, (_, i) => (
          <path key={i} d={`M${x + 20 + i * 40},${l.dolne} l${z((l.dolne - l.wydluzenia) * 0.2)},${z(l.wydluzenia - l.dolne)}`} stroke="#e4dcc8" strokeWidth={0.7} />
        ))}
      <text x={x + 6} y={l.bazowa} className={`sch__litery${kursywa ? ' sch__litery--kursywa' : ''}`} style={{ fontSize: z(wysX * 1.9), letterSpacing: `${rozstaw / 100}em` }}>
        {tekst}
      </text>
    </g>
  );
}

function Liternictwo() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-labelledby="sch-liternictwo-t" className="sch--papier">
      <title id="sch-liternictwo-t">
        Liternictwo w szkicowniku na liniach pomocniczych: nazwa polska pismem prostym między linią bazową a linią średnią, nazwa łacińska kursywą z ukośnymi liniami nachylenia, data i miejsce mniejszymi wersalikami.
      </title>
      <Liniatura x={30} y={70} szer={580} wysX={18} tekst="Krwawnik pospolity" />
      <Liniatura x={30} y={160} szer={580} wysX={16} tekst="Achillea millefolium L." kursywa />
      <Liniatura x={30} y={235} szer={580} wysX={10} tekst="27 XII 2026 · PUSZCZA KAMPINOSKA · −2°C" rozstaw={12} />
      <Tekst x={610} y={66} kotwica="end">
        linia bazowa
      </Tekst>
      <Tekst x={610} y={48} kotwica="end">
        linia średnia (wysokość x)
      </Tekst>
      <Tekst x={610} y={262} kotwica="end">
        wersaliki z rozstawem
      </Tekst>
    </svg>
  );
}

/** Five kinds of lettering, each with its job, and where each one goes on a plate. */
const RODZAJE: { nazwa: string; do: string; tekst: string; styl: CSSProperties; klasa: string }[] = [
  { nazwa: 'wersaliki z rozstawem', do: 'tytuł', tekst: 'NAPARSTNICA', klasa: 'sch__litery', styl: { fontSize: 26, letterSpacing: 5 } },
  { nazwa: 'minuskuła', do: 'nazwa polska', tekst: 'Naparstnica purpurowa', klasa: 'sch__litery', styl: { fontSize: 24 } },
  { nazwa: 'kursywa', do: 'nazwa łacińska, zawsze', tekst: 'Digitalis purpurea L.', klasa: 'sch__litery sch__litery--kursywa', styl: { fontSize: 24 } },
  { nazwa: 'małe pismo proste', do: 'etykiety części', tekst: 'płatek · pręcik · słupek', klasa: 'sch__litery', styl: { fontSize: 15, fontFamily: 'var(--in-font-ui)', letterSpacing: 0.5 } },
  { nazwa: 'cyfry i skróty', do: 'data, wymiar, skala', tekst: '12 VI 2026 · 118 cm · ×4', klasa: 'sch__litery', styl: { fontSize: 15, fontFamily: 'var(--in-font-ui)', fontVariantNumeric: 'tabular-nums' } },
];

function Znacznik({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={8} fill="#b8962e" />
      <text x={x} y={y + 3.5} textAnchor="middle" style={{ fontSize: 10, fill: '#ffffff', fontFamily: 'var(--in-font-ui)' }}>
        {String(n)}
      </text>
    </g>
  );
}

function RodzajeLiternictwa() {
  const okaz = archetyp(okazy(5));
  return (
    <svg viewBox="0 0 640 400" role="img" aria-labelledby="sch-rodzaje-liternictwa-t" className="sch--papier">
      <title id="sch-rodzaje-liternictwa-t">
        Pięć rodzajów liternictwa na liniach pomocniczych: wersaliki z rozstawem na tytuł, minuskuła na nazwę polską, kursywa na nazwę łacińską, małe pismo proste na etykiety części i cyfry ze skrótami na datę, wymiar i skalę. Obok plansza naparstnicy z numerami, które pokazują, gdzie idzie każdy z nich.
      </title>
      {RODZAJE.map((r, i) => {
        const y = 28 + i * 74;
        return (
          <g key={r.nazwa}>
            <Znacznik x={38} y={y + 6} n={i + 1} />
            <text x={56} y={y + 10} className="sch__tekst sch__tekst--akcent">
              {r.nazwa}
            </text>
            <text x={396} y={y + 10} textAnchor="end" className="sch__tekst">
              {r.do}
            </text>
            <path d={`M56,${y + 50} L396,${y + 50}`} stroke="#b8962e" strokeWidth={0.9} />
            <path d={`M56,${y + 38} L396,${y + 38} M56,${y + 30} L396,${y + 30}`} stroke="#e4dcc8" strokeWidth={0.7} />
            <text x={56} y={y + 50} className={r.klasa} style={{ ...r.styl, fill: '#2b2420' }}>
              {r.tekst}
            </text>
          </g>
        );
      })}
      {/* the same five on a plate */}
      <rect x={430} y={14} width={190} height={372} fill={PAPIER} stroke="#9c978c" />
      <text x={525} y={44} textAnchor="middle" className="sch__litery" style={{ fontSize: 13, letterSpacing: 3, fill: '#2b2420' }}>
        NAPARSTNICA
      </text>
      <Znacznik x={444} y={40} n={1} />
      <Naparstnica x={510} y={300} wys={230} okaz={okaz} />
      <path d="M532,132 L584,110 M536,190 L584,172" stroke="#5c574c" strokeWidth={0.6} />
      <text x={586} y={112} className="sch__tekst" style={{ fontSize: 8 }}>
        płatek
      </text>
      <text x={586} y={175} className="sch__tekst" style={{ fontSize: 8 }}>
        pręcik
      </text>
      <Znacznik x={606} y={140} n={4} />
      <path d="M444,312 L606,312" stroke="#d8cfb8" />
      <text x={525} y={330} textAnchor="middle" className="sch__litery" style={{ fontSize: 13, fill: '#2b2420' }}>
        Naparstnica purpurowa
      </text>
      <Znacznik x={444} y={326} n={2} />
      <text x={525} y={348} textAnchor="middle" className="sch__litery sch__litery--kursywa" style={{ fontSize: 12, fill: '#2b2420' }}>
        Digitalis purpurea L.
      </text>
      <Znacznik x={444} y={344} n={3} />
      <path d="M492,366 l40,0 M492,362 l0,8 M532,362 l0,8" stroke="#2b2420" strokeWidth={1} fill="none" />
      <text x={538} y={370} className="sch__tekst" style={{ fontSize: 9 }}>
        5 cm · 12 VI 2026
      </text>
      <Znacznik x={444} y={366} n={5} />
    </svg>
  );
}

function NotatkaTerenowa() {
  const wiersze: [string, string][] = [
    ['data', '27 grudnia 2026, 9:30–11:00'],
    ['miejsce', 'Puszcza Kampinoska, skraj lasu przy Granicy'],
    ['współrzędne', '52.32° N, 20.52° E'],
    ['pogoda', 'mgła, −2°C, bezwietrznie'],
    ['siedlisko', 'łąka, brzozy, rów z wodą'],
    ['okaz', 'pustułka ♂, poluje z drutu'],
  ];
  return (
    <svg viewBox="0 0 640 260" role="img" aria-labelledby="sch-notatka-terenowa-t" className="sch--papier">
      <title id="sch-notatka-terenowa-t">Blok danych terenowych: data i godzina, miejsce, współrzędne, pogoda, siedlisko i okaz, każde w osobnym wierszu, obok ikony słońca, chmury i termometru.</title>
      <rect x={30} y={20} width={430} height={220} fill={PAPIER} stroke="#9c978c" />
      {wiersze.map(([a, b], i) => (
        <g key={a}>
          <Tekst x={46} y={54 + i * 32} kotwica="start" klasa="sch__tekst--akcent">
            {a}
          </Tekst>
          <Tekst x={150} y={54 + i * 32} kotwica="start">
            {b}
          </Tekst>
          <path d={`M46,${62 + i * 32} L444,${62 + i * 32}`} stroke="#e4dcc8" />
        </g>
      ))}
      <g transform="translate(540 70)" fill="none" stroke="#2b2420" strokeWidth={1.2} strokeLinecap="round">
        <circle r={14} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <path key={i} d={`M${z(Math.cos(a) * 19)},${z(Math.sin(a) * 19)} L${z(Math.cos(a) * 25)},${z(Math.sin(a) * 25)}`} />;
        })}
      </g>
      <path d="M512,150 q0,-18 18,-18 q6,-14 22,-10 q16,-6 22,10 q16,2 14,18Z" fill="#ffffff" stroke="#2b2420" strokeWidth={1.2} />
      <g transform="translate(540 190)">
        <rect x={-5} y={-30} width={10} height={36} rx={5} fill="#ffffff" stroke="#2b2420" />
        <circle cy={12} r={9} fill="#c8321f" stroke="#2b2420" />
        <rect x={-2} y={-8} width={4} height={18} fill="#c8321f" />
      </g>
    </svg>
  );
}

function PracaSzkicownik() {
  const strony: [Temat, string[]][] = [
    ['pustulka', ['naglowek', 'szkic', 'detal', 'pasek', 'notatki']],
    ['pustulka', ['naglowek', 'mapka', 'szkic', 'notatki']],
    ['muchomor', ['naglowek', 'szkic', 'detal', 'pasek', 'notatki']],
    ['muchomor', ['naglowek', 'szkic', 'detal', 'notatki']],
    ['jaszczurka', ['naglowek', 'szkic', 'detal', 'pasek', 'notatki']],
    ['jaszczurka', ['naglowek', 'szkic', 'detal', 'notatki']],
    ['muchomor', ['naglowek', 'mapka', 'szkic', 'notatki']],
    ['pustulka', ['naglowek', 'szkic', 'pasek', 'notatki']],
  ];
  return (
    <svg viewBox="0 0 640 340" role="img" aria-labelledby="sch-praca-szkicownik-t" className="sch--papier">
      <title id="sch-praca-szkicownik-t">
        Osiem stron szkicownika w dwóch rzędach, wszystkie na tej samej siatce: nagłówek z datą, miejscem i pogodą, główny szkic po lewej, detal w kółku i pasek kolorów po prawej, notatki na dole. Strony o pustułce, muchomorze i jaszczurce, dwie z mapką trasy.
      </title>
      {strony.map(([t, b], i) => {
        const kol = i % 4;
        const rz = Math.floor(i / 4);
        return (
          <g key={i} transform={`translate(${20 + kol * 152} ${12 + rz * 166}) scale(0.47)`}>
            <Strona x={0} y={0} szer={296} wys={340} bloki={b} temat={t} etykiety={false} />
          </g>
        );
      })}
    </svg>
  );
}

export const schematySzkicownik: Record<string, { rysunek: () => ReactNode; podpis: string }> = {
  'trzy-tempa': { rysunek: TrzyTempa, podpis: 'Ten sam ptak w 30 sekund, 2 i 10 minut. Zawsze zaczynasz od gestu.' },
  'uklad-strony': { rysunek: UkladStrony, podpis: 'Strona szkicownika to bloki: nagłówek, szkic, detal, notatki, mapka.' },
  'uklady-strony': { rysunek: UkladyStrony, podpis: 'Cztery gotowe układy na tej samej siatce. Wybierz ten, który pasuje do dnia.' },
  'hierarchia-strony': { rysunek: HierarchiaStrony, podpis: 'Oko czyta stronę jak tekst: nagłówek, szkic, detale, notatki.' },
  'puste-miejsce': { rysunek: PusteMiejsce, podpis: 'Margines i jeden odstęp między blokami dają stronie oddech.' },
  'bledy-strony': { rysunek: BledyStrony, podpis: 'Cztery typowe błędy i strona zrobiona dobrze.' },
  'mapka-trasy': { rysunek: MapkaTrasy, podpis: 'Mapka: trasa, punkty obserwacji, północ i podziałka.' },
  'rodzaje-liternictwa': { rysunek: RodzajeLiternictwa, podpis: 'Pięć rodzajów pisma, każdy ma swoje miejsce na planszy.' },
  liternictwo: { rysunek: Liternictwo, podpis: 'Litery między liniami pomocniczymi: prosto, kursywą, wersalikami.' },
  'notatka-terenowa': { rysunek: NotatkaTerenowa, podpis: 'Dane terenowe: zawsze w tej samej kolejności, na każdej stronie.' },
  'praca-szkicownik': { rysunek: PracaSzkicownik, podpis: 'Osiem stron szkicownika: to jest praca tego modułu.' },
};
