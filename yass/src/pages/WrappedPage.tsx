/**
 * Verity Wrapped — Graffiti / Spotify Wrapped style
 * Bold flat colors, checkerboard, starburst, centered text.
 * Real images: open-book.png, flame illustration.
 */
import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BookCover from '../components/BookCover';
import { useAuth } from '../store/AuthContext';
import { useShelf } from '../store/ShelfContext';
import { useModal } from '../store/ModalContext';
import { BOOKS, getBookCover } from '../data/books';
import { getAllReviews } from '../data/storage';
import {
  getTotalPages, getBooksReadThisYear, getFavoriteGenre,
  getLongestStreak, getTopRatedBook, getFavoriteAuthor,
  getBusiestMonth, getTrendingBooksRead, getReadingPersonality, MONTH_NAMES,
  getReadingAge, getReadingPlace,
} from '../utils/wrapped';

// ─────────────────────────────────────────────────────────────────────────────
// TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  green:  '#C8FF00',
  lime:   '#E8FF4D',
  pink:   '#FF2D78',
  black:  '#0A0A0A',
  white:  '#FFFFFF',
  orange: '#FF6D00',
  yellow: '#FFE600',
  purple: '#7C3AED',
  cyan:   '#00E5FF',
  red:    '#FF1744',
};

// ─────────────────────────────────────────────────────────────────────────────
// GRAPHICS
// ─────────────────────────────────────────────────────────────────────────────

function Checker({ c1, c2, size=44, op=1 }: { c1:string; c2:string; size?:number; op?:number }) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size*2}' height='${size*2}'><rect width='${size}' height='${size}' fill='${c1}'/><rect x='${size}' y='${size}' width='${size}' height='${size}' fill='${c1}'/><rect x='${size}' width='${size}' height='${size}' fill='${c2}'/><rect y='${size}' width='${size}' height='${size}' fill='${c2}'/></svg>`;
  return <div style={{ position:'absolute', inset:0, pointerEvents:'none', opacity:op,
    backgroundImage:`url("data:image/svg+xml,${encodeURIComponent(svg)}")`, backgroundRepeat:'repeat' }} />;
}

// 9-point starburst via clip-path
function Star({ color, sz, top, left, right, bottom, rot=0, z=2 }: {
  color:string; sz:number; top?:string; left?:string; right?:string; bottom?:string; rot?:number; z?:number;
}) {
  return <div style={{ position:'absolute', top, left, right, bottom, width:sz, height:sz,
    background:color, zIndex:z, pointerEvents:'none', transform:`rotate(${rot}deg)`,
    clipPath:'polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)' }} />;
}

function Ring({ color, sz, bw=8, top, left, right, bottom, z=2 }: {
  color:string; sz:number; bw?:number; top?:string; left?:string; right?:string; bottom?:string; z?:number;
}) {
  return <div style={{ position:'absolute', top, left, right, bottom, width:sz, height:sz,
    borderRadius:'50%', border:`${bw}px solid ${color}`, zIndex:z, pointerEvents:'none' }} />;
}

// Strip of checker along an edge
function CheckerStrip({ pos, h=40, c1, c2, size=20, z=3 }: {
  pos:'top'|'bottom'|'left'|'right'; h?:number; c1:string; c2:string; size?:number; z?:number;
}) {
  const style: React.CSSProperties = { position:'absolute', zIndex:z, overflow:'hidden' };
  if (pos==='top')    { style.top=0; style.left=0; style.right=0; style.height=h; }
  if (pos==='bottom') { style.bottom=0; style.left=0; style.right=0; style.height=h; }
  if (pos==='left')   { style.top=0; style.bottom=0; style.left=0; style.width=h; }
  if (pos==='right')  { style.top=0; style.bottom=0; style.right=0; style.width=h; }
  return <div style={style}><Checker c1={c1} c2={c2} size={size} /></div>;
}

// ─────────────────────────────────────────────────────────────────────────────
// COUNT-UP
// ─────────────────────────────────────────────────────────────────────────────
function useCountUp(target: number, ms=1200, active=true): number {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) { setV(0); return; }
    setV(0); if (!target) return;
    const t0 = performance.now(); let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now-t0)/ms, 1);
      setV(Math.round((1-Math.pow(1-p,3))*target));
      if (p<1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, active]);
  return v;
}

// ─────────────────────────────────────────────────────────────────────────────
// BOOK THUMB
// ─────────────────────────────────────────────────────────────────────────────
function BookThumb({ bookId, title, gradient, w=52, h=74 }: {
  bookId:string; title:string; gradient:any; w?:number; h?:number;
}) {
  const [failed, setFailed] = useState(false);
  const url = getBookCover(bookId);
  if (!url || failed) return <BookCover title={title} gradient={gradient} size="sm" />;
  return <img src={url} alt={title} onError={() => setFailed(true)}
    style={{ width:w, height:h, objectFit:'cover', borderRadius:7, flexShrink:0,
      boxShadow:'0 6px 20px rgba(0,0,0,.4)' }} />;
}

// ─────────────────────────────────────────────────────────────────────────────
// CENTER SLIDE — reusable base. Text always centered.
// ─────────────────────────────────────────────────────────────────────────────
interface CenterSlideProps {
  bg: string;
  light?: boolean;
  label?: string;
  headline: React.ReactNode;
  unit?: string;
  sub?: string;
  badge?: string;
  badgeBg?: string;
  badgeColor?: string;
  extra?: React.ReactNode;
  decorators?: React.ReactNode;
}

function CenterSlide({ bg, light=false, label, headline, unit, sub, badge, badgeBg, badgeColor, extra, decorators }: CenterSlideProps) {
  const fg    = light ? C.white : C.black;
  const fgMid = light ? 'rgba(255,255,255,.7)' : 'rgba(0,0,0,.7)';
  const fgSub = light ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.45)';

  return (
    <div style={{ position:'relative', width:'100%', height:'100%', overflow:'hidden', background:bg }}>
      {decorators}
      <div style={{
        position:'absolute', inset:0, zIndex:10,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        textAlign:'center', padding:'80px 28px',
      }}>
        {label && (
          <p style={{ fontWeight:800, fontSize:'.65rem', letterSpacing:'.2em', textTransform:'uppercase',
            color:fgSub, marginBottom:12, animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .05s both' }}>
            {label}
          </p>
        )}
        <div style={{ animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) .1s both' }}>
          {headline}
        </div>
        {unit && (
          <p style={{ fontWeight:900, fontSize:'clamp(1.3rem,6vw,2.2rem)', color:fgMid,
            letterSpacing:'-.025em', marginTop:6, animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .18s both' }}>
            {unit}
          </p>
        )}
        {sub && (
          <p style={{ fontWeight:600, fontSize:'.9rem', color:fgSub, maxWidth:'26ch',
            lineHeight:1.45, marginTop:14, animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .26s both' }}>
            {sub}
          </p>
        )}
        {badge && (
          <div style={{ marginTop:16, padding:'8px 20px', borderRadius:999,
            background: badgeBg ?? (light ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.12)'),
            animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .34s both' }}>
            <p style={{ fontWeight:800, fontSize:'.85rem', margin:0, color: badgeColor ?? fg }}>{badge}</p>
          </div>
        )}
        {extra}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CHROME
// ─────────────────────────────────────────────────────────────────────────────
function ProgBar({ cur, tot, light=false }: { cur:number; tot:number; light?:boolean }) {
  return (
    <div style={{ display:'flex', gap:4, padding:'10px 16px 6px' }}>
      {Array.from({ length:tot }).map((_,i) => (
        <div key={i} style={{ flex:1, height:3, borderRadius:99,
          background: light ? 'rgba(255,255,255,.25)' : 'rgba(0,0,0,.18)' }}>
          <div style={{ height:'100%', borderRadius:99, width: i<=cur?'100%':'0%',
            background: light ? C.white : C.black, transition:'width .3s' }} />
        </div>
      ))}
    </div>
  );
}

function TapZones({ onNext, onPrev }: { onNext:()=>void; onPrev:()=>void }) {
  const tx = useRef<number|null>(null);
  return (
    <div style={{ position:'absolute', inset:0, zIndex:20, display:'flex' }}
      onTouchStart={e => { tx.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (tx.current===null) return;
        const d = tx.current - e.changedTouches[0].clientX;
        if (d>50) onNext(); else if (d<-50) onPrev();
        tx.current = null;
      }}>
      <div style={{ width:'33%', cursor:'pointer' }} onClick={onPrev} />
      <div style={{ flex:1 }} />
      <div style={{ width:'33%', cursor:'pointer' }} onClick={onNext} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDES
// ─────────────────────────────────────────────────────────────────────────────

// ── INTRO: green checker + pink star + split headline ─────────────────────────
function SlideIntro({ year, name }: { year:number; name:string }) {
  return (
    <CenterSlide bg={C.green} light={false}
      label={`${year} · wrapped`}
      headline={
        <p style={{ fontWeight:900, fontSize:'clamp(3rem,15vw,6.5rem)', lineHeight:.86,
          letterSpacing:'-.05em', color:C.black, margin:0 }}>
          Hành trình<br />của<br />
          <span style={{ color:C.pink, WebkitTextStroke:`2px ${C.black}` }}>{name}.</span>
        </p>
      }
      sub="Một năm đọc sách — được gói lại thành những khoảnh khắc."
      decorators={<>
        <Checker c1={C.green} c2={C.lime} size={44} op={.5} />
        <Star color={C.black} sz={170} top="-6%" right="-6%" rot={15} z={3} />
        <Star color={C.pink}  sz={110} bottom="-5%" left="-4%" rot={-10} z={3} />
        <Ring color={C.black} sz={130} bw={8} bottom="-4%" right="-4%" z={3} />
        <CheckerStrip pos="top" h={44} c1={C.black} c2={C.green} size={22} />
        <CheckerStrip pos="bottom" h={44} c1={C.black} c2={C.green} size={22} />
      </>}
    />
  );
}

// ── PAGES: pink bg, giant number, ghost word ──────────────────────────────────
function SlidePages({ pages, hours, active }: { pages:number; hours:number; active:boolean }) {
  const n = useCountUp(pages, 1400, active);
  return (
    <CenterSlide bg={C.pink} light={false}
      label="Bravo"
      headline={
        <p style={{ fontWeight:900, fontSize:'clamp(5rem,26vw,11rem)', lineHeight:.82,
          letterSpacing:'-.06em', color:C.black, margin:0 }}>
          {n.toLocaleString('vi')}
        </p>
      }
      unit="trang sách"
      sub={pages>0 ? `Khoảng ${hours} giờ bạn đã sống trong những trang sách.` : 'Hành trình ngàn trang bắt đầu từ trang đầu tiên!'}
      decorators={<>
        {/* Ghost word */}
        <div style={{ position:'absolute', inset:0, zIndex:1, display:'flex',
          alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
          <p style={{ fontWeight:900, fontSize:'clamp(8rem,42vw,20rem)', color:'rgba(0,0,0,.07)',
            letterSpacing:'-.06em', userSelect:'none', margin:0, lineHeight:1 }}>TRANG</p>
        </div>
        <Star color={C.black}  sz={180} top="-6%" right="-6%" rot={20} z={3} />
        <Ring color={C.black}  sz={120} bw={8}  bottom="-4%" left="-4%" z={3} />
        <CheckerStrip pos="bottom" h={40} c1={C.black} c2={C.pink} size={20} />
      </>}
    />
  );
}

// ── BOOKS: black + neon green diagonal ────────────────────────────────────────
function SlideBooks({ count, goal, pct, active, year }: {
  count:number; goal:number; pct:number; active:boolean; year:number;
}) {
  const n = useCountUp(count, 1200, active);
  return (
    <CenterSlide bg={C.black} light={true}
      label={`Mục tiêu ${year}`}
      headline={
        <p style={{ fontWeight:900, fontSize:'clamp(5rem,26vw,11rem)', lineHeight:.82,
          letterSpacing:'-.06em', color:C.green, margin:0 }}>
          {n}
        </p>
      }
      unit="cuốn sách"
      sub={`${pct}% mục tiêu ${goal} cuốn/năm`}
      decorators={<>
        <Star color={C.green}  sz={200} top="-7%" left="-7%" rot={-10} z={2} />
        <Star color={C.pink}   sz={150} bottom="-6%" right="-6%" rot={25} z={2} />
        <Ring color={C.green}  sz={160} bw={8} top="-5%" right="-5%" z={2} />
        <CheckerStrip pos="top" h={44} c1={C.green} c2="#1A1A1A" size={22} />
        {/* progress bar */}
        <div style={{ position:'absolute', bottom:36, left:28, right:28, zIndex:5 }}>
          <div style={{ height:4, background:'rgba(255,255,255,.12)', borderRadius:99, overflow:'hidden' }}>
            <div className="anim-progress" style={{ height:'100%', background:C.green,
              borderRadius:99, width:`${pct}%` }} />
          </div>
        </div>
      </>}
    />
  );
}

// ── GENRE: lime + black star strips ───────────────────────────────────────────
function SlideGenre({ genre, count }: { genre:string|null; count:number }) {
  return (
    <CenterSlide bg={C.yellow} light={false}
      label="Thể loại yêu thích"
      headline={
        <p style={{ fontWeight:900, fontSize:'clamp(3rem,16vw,7.5rem)', lineHeight:.82,
          letterSpacing:'-.04em', color:C.black, margin:0 }}>
          {genre ?? '—'}
        </p>
      }
      badge={count>0 ? `${count} cuốn trong năm nay` : undefined}
      badgeBg={C.black} badgeColor={C.yellow}
      decorators={<>
        <Checker c1={C.yellow} c2={C.lime} size={44} op={.4} />
        <Star color={C.pink}   sz={160} top="-6%" right="-6%" rot={12} z={3} />
        <Star color={C.black}  sz={110} bottom="-4%" left="-4%" rot={-8} z={3} />
        <CheckerStrip pos="top" h={44} c1={C.black} c2={C.yellow} size={22} />
        <CheckerStrip pos="bottom" h={44} c1={C.black} c2={C.yellow} size={22} />
      </>}
    />
  );
}

// ── STREAK: dark + flame image + glowing number ───────────────────────────────
function SlideStreak({ streak, active }: { streak:number; active:boolean }) {
  const n = useCountUp(streak, 1000, active);
  const msg = streak>2 ? 'Không bỏ lỡ một tuần nào!' : streak>0 ? 'Chuỗi đang được xây dựng.' : 'Bắt đầu chuỗi từ tuần này!';
  return (
    <div style={{ position:'relative', width:'100%', height:'100%', overflow:'hidden', background:'#1C0A00' }}>
      {/* deep warm gradient */}
      <div style={{ position:'absolute', inset:0, zIndex:1,
        background:'radial-gradient(ellipse 100% 80% at 50% 60%, #5A1A00 0%, #2A0800 55%, #1C0A00 100%)' }} />
      {/* checker strip top */}
      <CheckerStrip pos="top" h={44} c1="#FF7A30" c2="#1C0A00" size={22} />
      {/* glow behind flame */}
      <div style={{ position:'absolute', top:'10%', left:'50%', transform:'translateX(-50%)',
        width:280, height:280, borderRadius:'50%', zIndex:2,
        background:'radial-gradient(circle, rgba(255,120,30,.5) 0%, transparent 70%)',
        filter:'blur(28px)' }} />
      {/* Center layout: label → flame → number → sub, all stacked vertically centered */}
      <div style={{ position:'absolute', inset:0, zIndex:10,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        textAlign:'center', padding:'80px 28px', gap:0 }}>

        <p style={{ fontWeight:800, fontSize:'.65rem', letterSpacing:'.2em',
          textTransform:'uppercase', color:'rgba(255,180,80,.6)', marginBottom:16,
          animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .05s both' }}>
          Chuỗi kỷ lục
        </p>

        {/* Flame image — centered, white bg removed via mix-blend-mode */}
        <img
          src="/761d56b4-286d-4aa2-8551-3b991f01112d.png"
          alt="Ngọn lửa"
          style={{ width:200, height:200, objectFit:'contain',
            mixBlendMode:'multiply', filter:'saturate(1.2) brightness(1.05)',
            userSelect:'none', pointerEvents:'none', flexShrink:0,
            animation:'fadeUp .6s cubic-bezier(.16,1,.3,1) .1s both' }}
        />

        <div style={{ display:'flex', alignItems:'flex-end', gap:10, justifyContent:'center',
          marginTop:8, animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) .18s both' }}>
          <p style={{ fontWeight:900, fontSize:'clamp(5rem,26vw,11rem)', lineHeight:.82,
            letterSpacing:'-.06em', color:C.yellow, margin:0,
            textShadow:'0 0 40px rgba(255,160,30,.7), 2px 2px 0 rgba(0,0,0,.5)' }}>
            {n}
          </p>
          <p style={{ fontWeight:900, fontSize:'clamp(1.5rem,7vw,2.5rem)', color:C.yellow,
            opacity:.7, paddingBottom:14, margin:0 }}>tuần</p>
        </div>

        <p style={{ fontWeight:600, fontSize:'.9rem', color:'rgba(255,220,120,.5)',
          marginTop:14, lineHeight:1.45, maxWidth:'26ch',
          animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .28s both' }}>{msg}</p>
      </div>
    </div>
  );
}

// ── READING AGE: purple + lime ────────────────────────────────────────────────
function SlideAge({ readingAge, active }: { readingAge:ReturnType<typeof getReadingAge>; active:boolean }) {
  const n = useCountUp(readingAge?.avgYear ?? 0, 1200, active);
  return (
    <CenterSlide bg={C.purple} light={true}
      label="Tuổi đọc sách của bạn"
      headline={
        readingAge
          ? <p style={{ fontWeight:900, fontSize:'clamp(5rem,26vw,11rem)', lineHeight:.82,
              letterSpacing:'-.06em', color:C.lime, margin:0 }}>{n}</p>
          : <p style={{ fontWeight:900, fontSize:'clamp(2rem,9vw,3.5rem)', lineHeight:.88,
              letterSpacing:'-.035em', color:C.lime, margin:0 }}>
              Hành trình của bạn còn ở phía trước.
            </p>
      }
      unit={readingAge?.era}
      sub={readingAge?.label}
      decorators={<>
        <Star color={C.lime}   sz={190} top="-6%" left="-6%" rot={-15} z={2} />
        <Ring color={C.lime}   sz={160} bw={8}  bottom="-5%" right="-5%" z={2} />
        <Star color={C.pink}   sz={120} bottom="-4%" left="-4%" rot={10} z={2} />
        <CheckerStrip pos="right" h={44} c1={C.lime} c2={C.purple} size={22} />
      </>}
    />
  );
}

// ── READING PLACE: orange checker ────────────────────────────────────────────
// ── SVG: starry night with two silhouettes on grass ──────────────────────────
// ── READING PLACE — mỗi kết quả có background riêng ──────────────────────────

function MorningBg() {
  return (
    <div style={{ position:'absolute', inset:0, zIndex:1 }}>
      <div style={{ position:'absolute', inset:0,
        background:'linear-gradient(to bottom, #FF9A6C 0%, #FFD4A3 35%, #FFF1DC 60%, #FFECD2 100%)' }} />
      <div style={{ position:'absolute', bottom:'28%', left:'50%', transform:'translateX(-50%)',
        width:70, height:70, borderRadius:'50%',
        background:'radial-gradient(circle, #FFE566 0%, #FFB830 60%, transparent 80%)',
        boxShadow:'0 0 60px 20px rgba(255,180,30,.4)' }} />
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg,i) => (
        <div key={i} style={{ position:'absolute', bottom:'calc(28% + 35px)', left:'50%',
          width:2, height:40, background:'rgba(255,200,50,.5)',
          transformOrigin:'bottom center',
          transform:`translateX(-50%) rotate(${deg}deg) translateY(-38px)` }} />
      ))}
      <div style={{ position:'absolute', bottom:'22%', left:'-5%', right:'-5%', height:120,
        background:'#2D5A1B', borderRadius:'50% 50% 0 0 / 40% 40% 0 0' }} />
      <div style={{ position:'absolute', bottom:'22%', right:'-5%', width:'60%', height:90,
        background:'#3A6E22', borderRadius:'50% 50% 0 0 / 40% 40% 0 0' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'22%',
        background:'linear-gradient(to bottom, #2D5A1B, #1A3A0A)' }} />
      <svg style={{ position:'absolute', top:'18%', left:'20%', width:80, height:30, opacity:.6 }}
        viewBox="0 0 80 30">
        <path d="M0 15 Q8 8 16 15" stroke="#1A1008" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M20 12 Q28 5 36 12" stroke="#1A1008" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M50 10 Q58 3 66 10" stroke="#1A1008" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function NoonBg() {
  return (
    <div style={{ position:'absolute', inset:0, zIndex:1 }}>
      <div style={{ position:'absolute', inset:0,
        background:'linear-gradient(to bottom, #1A8FD1 0%, #38B6FF 40%, #87CEEB 80%, #B8E8FF 100%)' }} />
      <div style={{ position:'absolute', top:'10%', right:'20%',
        width:60, height:60, borderRadius:'50%',
        background:'radial-gradient(circle, #FFFDE7 0%, #FFE566 50%, transparent 75%)',
        boxShadow:'0 0 50px 15px rgba(255,230,80,.5)' }} />
      <div style={{ position:'absolute', top:'18%', left:'10%', width:120, height:40,
        background:'rgba(255,255,255,.85)', borderRadius:999,
        boxShadow:'30px -10px 0 20px rgba(255,255,255,.75), -20px 5px 0 15px rgba(255,255,255,.7)' }} />
      <div style={{ position:'absolute', top:'28%', right:'8%', width:90, height:30,
        background:'rgba(255,255,255,.75)', borderRadius:999,
        boxShadow:'20px -8px 0 15px rgba(255,255,255,.65)' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'25%',
        background:'linear-gradient(to bottom, #4A8A2A, #2D5A1B)' }} />
      <div style={{ position:'absolute', bottom:'24%', left:'15%', width:12, height:70, background:'#1A3A0A' }} />
      <div style={{ position:'absolute', bottom:'40%', left:'5%', width:80, height:80,
        borderRadius:'50%', background:'#2D5A1B' }} />
      <div style={{ position:'absolute', bottom:'24%', right:'18%', width:10, height:55, background:'#1A3A0A' }} />
      <div style={{ position:'absolute', bottom:'36%', right:'8%', width:65, height:65,
        borderRadius:'50%', background:'#356818' }} />
    </div>
  );
}

function EveningBg() {
  const stars2 = [[12,8],[25,5],[40,12],[58,6],[72,10],[85,7],[93,14],[18,20],[48,18],[78,16]] as [number,number][];
  return (
    <div style={{ position:'absolute', inset:0, zIndex:1 }}>
      <div style={{ position:'absolute', inset:0,
        background:'linear-gradient(to bottom, #1A0A2E 0%, #2D1B4E 30%, #4A2870 55%, #6B3A8A 75%, #3A1A4A 100%)' }} />
      {stars2.map((sv,i) => (
        <div key={i} style={{ position:'absolute', left:`${sv[0]}%`, top:`${sv[1]}%`,
          width: i%3===0?3:2, height: i%3===0?3:2, borderRadius:'50%',
          background:'white', opacity: i%2===0 ? 0.9 : 0.6 }} />
      ))}
      <div style={{ position:'absolute', top:'8%', right:'15%', width:36, height:36,
        borderRadius:'50%', background:'#FFF8DC',
        boxShadow:'0 0 20px 6px rgba(255,230,100,.3)' }} />
      <div style={{ position:'absolute', top:'8%', right:'12%', width:36, height:36,
        borderRadius:'50%', background:'#2D1B4E' }} />
      <svg style={{ position:'absolute', bottom:'20%', left:'50%', transform:'translateX(-50%)',
        width:140, height:100 }} viewBox="0 0 140 100">
        <polygon points="70,5 5,55 135,55" fill="#1A0A2E" />
        <rect x="20" y="55" width="100" height="45" fill="#0D0718" />
        <rect x="35" y="65" width="22" height="20" rx="2" fill="#FFE566" opacity="0.9" />
        <rect x="83" y="65" width="22" height="20" rx="2" fill="#FFD4A3" opacity="0.85" />
        <rect x="58" y="78" width="24" height="22" rx="2" fill="#2A1A0A" />
      </svg>
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'20%',
        background:'linear-gradient(to bottom, #0D0718, #080510)' }} />
      <div style={{ position:'absolute', bottom:'18%', left:'50%', transform:'translateX(-50%)',
        width:60, height:30,
        background:'radial-gradient(ellipse, rgba(255,210,80,.2) 0%, transparent 70%)' }} />
    </div>
  );
}

function AnywheresBg() {
  const pins = [[30,28,'#FF2D78'],[62,55,'#C8FF00'],[45,40,'#FFE600']] as [number,number,string][];
  return (
    <div style={{ position:'absolute', inset:0, zIndex:1,
      background:'linear-gradient(135deg, #1A0A2E 0%, #0D3A5A 35%, #0A2E1A 65%, #2E1A0A 100%)' }}>
      <div style={{ position:'absolute', top:'50%', left:'50%',
        transform:'translate(-50%,-50%)', width:260, height:260,
        borderRadius:'50%', border:'2px solid rgba(255,255,255,.12)',
        boxShadow:'0 0 60px rgba(100,180,255,.15)' }} />
      <div style={{ position:'absolute', top:'50%', left:'50%',
        transform:'translate(-50%,-50%)', width:180, height:180,
        borderRadius:'50%', border:'1px solid rgba(255,255,255,.08)' }} />
      {['-30%','0%','30%'].map((t,i) => (
        <div key={i} style={{ position:'absolute', top:`calc(50% + ${t})`,
          left:'50%', transform:'translate(-50%,-50%)',
          width:260, height:4, background:'rgba(255,255,255,.06)', borderRadius:99 }} />
      ))}
      {[[8,15],[20,8],[35,20],[55,10],[70,18],[85,12],[92,22],
        [5,45],[15,55],[88,42],[95,58],[3,70],[90,75]].map((pt,i) => (
        <div key={i} style={{ position:'absolute', left:`${pt[0]}%`, top:`${pt[1]}%`,
          width:2.5, height:2.5, borderRadius:'50%', background:'white', opacity:0.5 }} />
      ))}
      {pins.map((pv,i) => (
        <div key={i} style={{ position:'absolute', top:`${pv[1]}%`, left:`${pv[0]}%`, zIndex:3,
          width:12, height:12, borderRadius:'50%', background:pv[2],
          boxShadow:`0 0 8px ${pv[2]}` }} />
      ))}
    </div>
  );
}

function SlidePlace({ place }: { place:ReturnType<typeof getReadingPlace> }) {
  const isNight   = place.place === 'Đêm khuya';
  const isMorning = place.place === 'Buổi sáng sớm';
  const isNoon    = place.place === 'Giữa ngày';
  const isEvening = place.place === 'Buổi tối';

  // Text color: sáng sớm + giữa ngày = tối; còn lại = sáng
  const lightText = isNight || isEvening || !isMorning && !isNoon;
  const textColor = isMorning || isNoon ? '#1A1008' : '#FFFEF9';
  const subColor  = isMorning || isNoon ? 'rgba(26,16,8,.5)' : 'rgba(255,254,249,.5)';

  const bgComp = isNight   ? <StarryNightBg />
               : isMorning ? <MorningBg />
               : isNoon    ? <NoonBg />
               : isEvening ? <EveningBg />
               : <AnywheresBg />;

  return (
    <div style={{ position:'relative', width:'100%', height:'100%', overflow:'hidden' }}>
      {bgComp}

      {/* Text centered upper area so it doesn't overlap the scene */}
      <div style={{ position:'absolute', top:'10%', left:0, right:0, zIndex:10,
        display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center',
        padding:'0 28px', animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) .1s both' }}>
        <p style={{ fontWeight:800, fontSize:'.65rem', letterSpacing:'.2em',
          textTransform:'uppercase', color:subColor, marginBottom:12 }}>
          Nơi bạn đọc sách
        </p>
        <span style={{ fontSize:'clamp(3rem,14vw,5.5rem)', lineHeight:1, display:'block', marginBottom:8 }}>
          {place.emoji}
        </span>
        <p style={{ fontWeight:900, fontSize:'clamp(2rem,10vw,4rem)', lineHeight:.88,
          letterSpacing:'-.04em', color:textColor, margin:0 }}>
          {place.place}
        </p>
        <p style={{ fontWeight:600, fontSize:'.9rem', color:subColor,
          marginTop:14, lineHeight:1.45, maxWidth:'26ch',
          animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .25s both' }}>
          {place.desc}
        </p>
      </div>
    </div>
  );
}
function StarryNightBg() {
  const SD = [
    '8% 6%','15% 12%','22% 4%','30% 9%','38% 5%','45% 14%','53% 7%','60% 11%','68% 4%','75% 10%',
    '5% 20%','20% 18%','35% 17%','50% 19%','65% 16%','80% 18%','95% 20%',
    '3% 32%','18% 30%','33% 28%','48% 31%','63% 29%','78% 32%','92% 30%',
    '7% 45%','21% 48%','36% 40%','52% 43%','67% 41%','81% 42%','96% 44%',
    '2% 55%','17% 58%','32% 56%','47% 54%','62% 52%','76% 53%','91% 54%',
    '6% 65%','20% 68%','34% 61%','49% 63%','64% 62%','79% 63%','93% 64%',
  ];
  return (
    <div style={{ position:'absolute', inset:0, zIndex:1,
      background:'linear-gradient(to bottom, #050818 0%, #0D1B3E 40%, #1A2A4A 75%, #0F1C30 100%)' }}>
      <div style={{ position:'absolute', top:'10%', right:'18%', width:38, height:38,
        borderRadius:'50%', background:'radial-gradient(circle, #FFF8DC 0%, #FFE87A 55%, transparent 80%)',
        boxShadow:'0 0 30px 10px rgba(255,230,80,.25)' }} />
      {SD.map((pos, i) => {
        const pp = pos.split(' ');
        const sz = i%7===0 ? 3 : i%5===0 ? 2.5 : i%3===0 ? 2 : 1.5;
        const op = i%5===0 ? 1 : i%3===0 ? 0.85 : 0.65;
        return <div key={i} style={{ position:'absolute', left:pp[0], top:pp[1],
          width:sz, height:sz, borderRadius:'50%',
          background:'white', opacity:op, transform:'translate(-50%,-50%)' }} />;
      })}
      <div style={{ position:'absolute', top:'15%', left:'30%', width:'55%', height:'40%',
        borderRadius:'50%', background:'rgba(140,160,230,.08)',
        transform:'rotate(-25deg)', filter:'blur(18px)' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'22%',
        background:'linear-gradient(to bottom, #1A3A0A 0%, #0A1A04 100%)' }} />
      <svg style={{ position:'absolute', bottom:'21%', left:'50%', transform:'translateX(-50%)',
        width:120, height:70, overflow:'visible' }}
        viewBox="0 0 120 70">
        <ellipse cx="30" cy="68" rx="14" ry="4" fill="#0A1A04" />
        <rect x="22" y="40" width="16" height="28" rx="4" fill="#0A0E18" />
        <circle cx="30" cy="34" r="8" fill="#0A0E18" />
        <line x1="38" y1="50" x2="55" y2="38" stroke="#0A0E18" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="90" cy="68" rx="14" ry="4" fill="#0A1A04" />
        <rect x="82" y="40" width="16" height="28" rx="4" fill="#0D1220" />
        <circle cx="90" cy="34" r="8" fill="#0D1220" />
        <line x1="82" y1="50" x2="68" y2="40" stroke="#0D1220" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div style={{ position:'absolute', bottom:'20%', left:0, right:0, height:40,
        background:'radial-gradient(ellipse 100% 100% at 50% 100%, rgba(60,100,160,.2) 0%, transparent 70%)' }} />
    </div>
  );
}

// ── AUTHOR: pink + ghost initial ──────────────────────────────────────────────
function SlideAuthor({ author, count, year }: { author:string; count:number; year:number }) {
  return (
    <CenterSlide bg={C.pink} light={false}
      label="Tác giả đọc nhiều nhất"
      headline={
        <p style={{ fontWeight:900, fontSize:'clamp(2.2rem,10vw,4.5rem)', lineHeight:.88,
          letterSpacing:'-.04em', color:C.black, margin:0 }}>
          {author}
        </p>
      }
      badge={`${count} cuốn · ${year}`}
      badgeBg={C.black} badgeColor={C.pink}
      decorators={<>
        {/* Ghost initial */}
        <div style={{ position:'absolute', inset:0, zIndex:1, display:'flex',
          alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
          <p style={{ fontWeight:900, fontSize:'clamp(10rem,55vw,26rem)', color:'rgba(0,0,0,.07)',
            letterSpacing:'-.06em', userSelect:'none', margin:0, lineHeight:1 }}>
            {author.charAt(0).toUpperCase()}
          </p>
        </div>
        <Ring color={C.black}  sz={180} bw={10} top="-6%" right="-6%" z={3} />
        <Star color={C.black}  sz={140} bottom="-5%" left="-5%" rot={-12} z={3} />
        <CheckerStrip pos="top" h={44} c1={C.black} c2={C.pink} size={22} />
      </>}
    />
  );
}

// ── TOP BOOK: black + cover photo ─────────────────────────────────────────────
function SlideTopBook({ book }: { book:ReturnType<typeof getTopRatedBook> }) {
  if (!book) return null;
  const [failed, setFailed] = useState(false);
  const url = getBookCover(book.id);
  return (
    <div style={{ position:'relative', width:'100%', height:'100%',
      background:C.black, overflow:'hidden' }}>
      {url && !failed && (
        <img src={url} alt={book.title} onError={() => setFailed(true)}
          style={{ position:'absolute', inset:0, width:'100%', height:'100%',
            objectFit:'cover', objectPosition:'center top', zIndex:1, opacity:.3 }} />
      )}
      <div style={{ position:'absolute', inset:0, zIndex:2,
        background:'linear-gradient(to top, rgba(0,0,0,.97) 40%, rgba(0,0,0,.5) 100%)' }} />
      <CheckerStrip pos="top" h={48} c1={C.pink} c2={C.black} size={24} z={5} />
      <Star color={C.pink}  sz={130} top="-4%" right="-4%" rot={15} z={6} />
      <Ring color={C.yellow} sz={110} bw={6} bottom="-4%" left="-4%" z={6} />

      <div style={{ position:'absolute', inset:0, zIndex:10, display:'flex',
        flexDirection:'column', alignItems:'center', justifyContent:'center',
        textAlign:'center', padding:'80px 28px' }}>
        <div style={{ marginBottom:20, animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) .05s both' }}>
          <BookThumb bookId={book.id} title={book.title} gradient={book.gradient} w={90} h={126} />
        </div>
        <p style={{ fontWeight:800, fontSize:'.65rem', letterSpacing:'.2em',
          textTransform:'uppercase', color:C.pink, marginBottom:10,
          animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .1s both' }}>
          Cuốn sách yêu thích của bạn
        </p>
        <p style={{ fontWeight:900, fontSize:'clamp(1.8rem,8.5vw,3.2rem)', lineHeight:.88,
          letterSpacing:'-.035em', color:C.white, margin:0, maxWidth:'20ch',
          animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) .15s both' }}>
          {book.title}
        </p>
        <p style={{ fontWeight:700, fontSize:'.9rem', color:'rgba(255,255,255,.45)',
          marginTop:8, animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .22s both' }}>
          {book.author}
        </p>
        <div style={{ display:'flex', gap:4, marginTop:12, justifyContent:'center',
          animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .28s both' }}>
          {[1,2,3,4,5].map(s=>(
            <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill={C.pink}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── BUSIEST MONTH: yellow ─────────────────────────────────────────────────────
function SlideBusiest({ month, count, trending }: { month:number; count:number; trending:number }) {
  return (
    <CenterSlide bg={C.yellow} light={false}
      label="Tháng vàng của bạn"
      headline={
        <p style={{ fontWeight:900, fontSize:'clamp(3rem,14vw,6.5rem)', lineHeight:.82,
          letterSpacing:'-.05em', color:C.black, margin:0 }}>
          {MONTH_NAMES[month]}
        </p>
      }
      sub={`${count} cuốn hoàn thành${trending>0 ? ` · ${trending} cuốn trending` : ''}`}
      decorators={<>
        <Star color={C.pink}   sz={200} top="-7%" right="-7%" rot={15} z={3} />
        <Ring color={C.black}  sz={150} bw={8}  bottom="-5%" left="-5%" z={3} />
        <Star color={C.black}  sz={110} top="-4%" left="-4%" rot={-5} z={3} />
        <CheckerStrip pos="bottom" h={44} c1={C.black} c2={C.yellow} size={22} />
      </>}
    />
  );
}

// ── OPEN-BOOK RANKING ─────────────────────────────────────────────────────────
function FloatCover({ bookId, title, gradient, style }: {
  bookId:string; title:string; gradient:any; style:React.CSSProperties;
}) {
  const [failed, setFailed] = useState(false);
  const url = getBookCover(bookId);
  return (
    <div className="rank-float-cover" style={{ position:'absolute', zIndex:12, ...style }}>
      {url && !failed
        ? <img src={url} alt={title} onError={() => setFailed(true)}
            style={{ width:'100%', height:'100%', objectFit:'cover', borderRadius:8,
              boxShadow:'0 12px 40px rgba(0,0,0,.55)' }} />
        : <BookCover title={title} gradient={gradient} size="sm" />}
    </div>
  );
}
function getFloatPositions(count:number): React.CSSProperties[] {
  if (count===1) return [{ bottom:'calc(10% + 130px)', left:'50%',
    transform:'translateX(-50%)', width:80, height:112 }];
  const cfg: React.CSSProperties[] = [
    { bottom:'calc(10% + 100px)', left:'calc(50% - 140px)', width:62, height:88 },
    { bottom:'calc(10% + 100px)', left:'calc(50% + 78px)',  width:62, height:88 },
    { bottom:'calc(10% + 20px)',  left:'calc(50% - 170px)', width:54, height:76 },
    { bottom:'calc(10% + 20px)',  left:'calc(50% + 116px)', width:54, height:76 },
    { bottom:'calc(10% + 190px)', left:'calc(50% - 27px)',  width:54, height:76 },
  ];
  return cfg.slice(0, count);
}
function SlideOpenBook({ title, items }: {
  title:string;
  items:{ rank:number; label:string; sub?:string; bookId?:string; gradient?:any }[];
}) {
  const valid = items.slice(0,5).filter(i=>i.bookId&&i.gradient);
  const positions = getFloatPositions(valid.length);
  return (
    <div style={{ position:'relative', width:'100%', height:'100%',
      background:C.black, overflow:'hidden' }}>
      <CheckerStrip pos="top" h={44} c1={C.green} c2={C.black} size={22} />
      <Star color={C.pink}  sz={200} top="2%" right="-7%" rot={18} z={3} />
      <Ring color={C.green} sz={120} bw={7} bottom="4%" left="-4%" z={3} />

      {/* Title centered top */}
      <div style={{ position:'absolute', top:'14%', left:0, right:0, zIndex:10,
        textAlign:'center', padding:'0 24px',
        animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) .15s both' }}>
        <p style={{ fontWeight:800, fontSize:'.62rem', letterSpacing:'.2em',
          textTransform:'uppercase', color:C.green, opacity:.7, marginBottom:4 }}>
          Verity {new Date().getFullYear()}
        </p>
        <p style={{ fontWeight:900, fontSize:'clamp(1.5rem,7vw,2.4rem)',
          color:C.white, letterSpacing:'-.03em', lineHeight:.9, margin:0 }}>{title}</p>
      </div>

      {/* Open book */}
      <div style={{ position:'absolute', inset:'0 0 10% 0', zIndex:5,
        display:'flex', alignItems:'flex-end', justifyContent:'center' }}>
        <div className="rank-book-scene">
          <img src="/open-book.png" alt="Cuốn sách đang mở"
            style={{ width:290, maxWidth:'84vw', display:'block',
              userSelect:'none', pointerEvents:'none' }} />
        </div>
      </div>

      {/* Floating covers */}
      {valid.map((item,i) => (
        <FloatCover key={item.bookId} bookId={item.bookId!} title={item.label}
          gradient={item.gradient}
          style={{ ...positions[i], animationDelay:`${0.9+i*0.08}s` } as React.CSSProperties} />
      ))}

      {/* Pills */}
      <div style={{ position:'absolute', bottom:6, left:0, right:0, zIndex:20, padding:'0 16px',
        display:'flex', gap:6, justifyContent:'center', flexWrap:'wrap',
        animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) 1.3s both' }}>
        {items.slice(0,5).map(item => (
          <div key={item.rank} style={{ display:'flex', alignItems:'center', gap:4,
            padding:'5px 10px', background:C.green, borderRadius:999 }}>
            <span style={{ fontWeight:900, fontSize:'.6rem', color:C.black }}>#{item.rank}</span>
            <span style={{ fontWeight:700, fontSize:'.6rem', color:C.black,
              maxWidth:'10ch', overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis' }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── RANKING LIST: pink rows ───────────────────────────────────────────────────
function SlideRankingList({ title, items }: {
  title:string;
  items:{ rank:number; label:string; sub?:string; bookId?:string; gradient?:any }[];
}) {
  return (
    <div style={{ position:'relative', width:'100%', height:'100%',
      background:C.pink, overflow:'hidden' }}>
      <Star color={C.black}  sz={160} top="-5%" right="-5%" rot={15} z={2} />
      <Ring color={C.black}  sz={110} bw={7} bottom="-4%" left="-4%" z={2} />
      <CheckerStrip pos="bottom" h={36} c1={C.black} c2={C.pink} size={18} />

      <div style={{ position:'absolute', inset:0, zIndex:10, display:'flex',
        flexDirection:'column', padding:'52px 20px 48px', overflowY:'auto' }}>
        <div style={{ textAlign:'center', marginBottom:16,
          animation:'fadeUp .4s cubic-bezier(.16,1,.3,1) .05s both' }}>
          <p style={{ fontWeight:800, fontSize:'.6rem', letterSpacing:'.2em',
            textTransform:'uppercase', color:'rgba(0,0,0,.4)', marginBottom:4 }}>Verity Wrapped</p>
          <p style={{ fontWeight:900, fontSize:'clamp(1.5rem,7.5vw,2.6rem)',
            letterSpacing:'-.03em', color:C.black, lineHeight:.9, margin:0 }}>{title}</p>
        </div>
        <div style={{ height:2, background:'rgba(0,0,0,.18)', marginBottom:4 }} />
        {items.slice(0,5).map((item,i) => (
          <div key={item.rank} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 0',
            borderBottom: i<Math.min(items.length,5)-1 ? '2px solid rgba(0,0,0,.12)' : 'none',
            animation:`fadeUp .4s cubic-bezier(.16,1,.3,1) ${.08+i*.07}s both` }}>
            <span style={{ fontWeight:900, letterSpacing:'-.04em', flexShrink:0,
              textAlign:'right', width:44, lineHeight:1,
              fontSize: i===0?'2.8rem':'1.9rem',
              color: i===0?C.black:'rgba(0,0,0,.3)' }}>{item.rank}</span>
            {item.bookId && item.gradient && (
              <BookThumb bookId={item.bookId} title={item.label} gradient={item.gradient}
                w={i===0?52:42} h={i===0?73:59} />
            )}
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontWeight:900, letterSpacing:'-.02em', lineHeight:1.1,
                wordBreak:'break-word', margin:0,
                fontSize: i===0?'1.05rem':'.9rem',
                color: i===0?C.black:'rgba(0,0,0,.8)' }}>{item.label}</p>
              {item.sub && <p style={{ fontSize:'.72rem', fontWeight:600,
                color:'rgba(0,0,0,.45)', marginTop:2 }}>{item.sub}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── PERSONALITY: split green/black ───────────────────────────────────────────
function SlidePersonality({ p, books, year }: {
  p:{ title:string; emoji:string; desc:string }; books:number; year:number;
}) {
  return (
    <CenterSlide bg={C.black} light={true}
      label="Verity xác định bạn là"
      headline={
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:12 }}>
          <span style={{ fontSize:'clamp(3.5rem,16vw,6rem)', lineHeight:1 }}>{p.emoji}</span>
          <p style={{ fontWeight:900, fontSize:'clamp(2rem,10vw,4rem)', lineHeight:.88,
            letterSpacing:'-.04em', color:C.green, margin:0 }}>
            {p.title}
          </p>
        </div>
      }
      sub={p.desc}
      badge={`${year} · ${books} cuốn sách`}
      decorators={<>
        {/* Top half green checker */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:'48%', zIndex:1, overflow:'hidden' }}>
          <div style={{ position:'absolute', inset:0, background:C.green }} />
          <Checker c1={C.green} c2={C.lime} size={40} />
        </div>
        <div style={{ position:'absolute', top:'48%', left:0, right:0, height:4,
          background:C.black, zIndex:4 }} />
        <Star color={C.pink}  sz={130} top="-4%" right="-4%" rot={22} z={5} />
        <Ring color={C.green} sz={120} bw={7}  bottom="-4%" left="-4%" z={5} />
      </>}
    />
  );
}

// ── SHARE: green checker ──────────────────────────────────────────────────────
function SlideShare({ year, name, booksRead, goal, totalPages, genre, streak, personality }: {
  year:number; name:string; booksRead:number; goal:number;
  totalPages:number; genre:{ genre:string }|null; streak:number;
  personality:{ title:string; emoji:string };
}) {
  const pct = Math.min(100, Math.round((booksRead/goal)*100));
  return (
    <div style={{ position:'relative', width:'100%', height:'100%',
      background:C.green, overflow:'hidden' }}>
      <Checker c1={C.green} c2={C.lime} size={48} op={.45} />
      <CheckerStrip pos="top"    h={48} c1={C.black} c2={C.green} size={24} />
      <CheckerStrip pos="bottom" h={36} c1={C.black} c2={C.green} size={18} />
      <Star color={C.pink}  sz={300} top="-10%" left="50%" rot={-12} z={2} />
      <Ring color={C.black} sz={130} bw={8} bottom="5%" right="-4%" z={3} />

      <div style={{ position:'absolute', inset:0, zIndex:10, display:'flex',
        flexDirection:'column', justifyContent:'center', alignItems:'center',
        gap:16, padding:'64px 20px 50px', animation:'fadeIn .5s ease .05s both' }}>
        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
          width:'100%', maxWidth:320 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <div style={{ width:28, height:28, borderRadius:'50%', background:C.black,
              display:'flex', alignItems:'center', justifyContent:'center' }}>
              <span style={{ fontWeight:900, color:C.green, fontSize:14, lineHeight:1 }}>v</span>
            </div>
            <span style={{ fontWeight:900, fontSize:'1rem', letterSpacing:'-.03em', color:C.black }}>verity.</span>
          </div>
          <span style={{ fontSize:'.6rem', fontWeight:800, letterSpacing:'.15em',
            textTransform:'uppercase', color:'rgba(0,0,0,.4)' }}>Wrapped {year}</span>
        </div>
        {/* Personality */}
        <div style={{ textAlign:'center' }}>
          <span style={{ fontSize:'clamp(2.8rem,14vw,5.5rem)', lineHeight:1, display:'block', marginBottom:6 }}>
            {personality.emoji}
          </span>
          <p style={{ fontWeight:900, fontSize:'clamp(1.8rem,9vw,3.2rem)',
            letterSpacing:'-.04em', color:C.black, lineHeight:.88, margin:0 }}>
            {personality.title}
          </p>
          <p style={{ fontWeight:700, fontSize:'.82rem', color:'rgba(0,0,0,.5)', marginTop:4 }}>{name}</p>
        </div>
        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, width:'100%', maxWidth:320 }}>
          {[
            { l:'Sách đã đọc', v:`${booksRead}/${goal}` },
            { l:'Trang sách',  v:totalPages.toLocaleString('vi')||'0' },
            { l:'Thể loại',   v:genre?.genre??'—' },
            { l:'Chuỗi dài',  v:`${streak} tuần` },
          ].map(s=>(
            <div key={s.l} style={{ background:'rgba(0,0,0,.1)', borderRadius:10, padding:'10px 12px' }}>
              <p style={{ fontSize:'.58rem', fontWeight:800, textTransform:'uppercase',
                letterSpacing:'.12em', color:'rgba(0,0,0,.4)', marginBottom:2 }}>{s.l}</p>
              <p style={{ fontWeight:900, fontSize:'1.1rem', color:C.black,
                letterSpacing:'-.02em', margin:0 }}>{s.v}</p>
            </div>
          ))}
        </div>
        {/* Progress */}
        <div style={{ width:'100%', maxWidth:320 }}>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:'.7rem',
            fontWeight:700, color:'rgba(0,0,0,.4)', marginBottom:4 }}>
            <span>Mục tiêu {year}</span><span>{pct}%</span>
          </div>
          <div style={{ height:5, background:'rgba(0,0,0,.14)', borderRadius:99, overflow:'hidden' }}>
            <div className="anim-progress" style={{ height:'100%', background:C.black,
              borderRadius:99, width:`${pct}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// OUTRO
// ─────────────────────────────────────────────────────────────────────────────
function OutroScreen({ year, booksRead, totalPages, favoriteGenre, longestStreak,
  readingAge, readingPlace, personality, navigate, onReplay }: any) {
  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background:C.black }}>
      <CheckerStrip pos="top"    h={48} c1={C.green}  c2={C.black} size={24} z={4} />
      <CheckerStrip pos="bottom" h={36} c1={C.pink}   c2={C.black} size={18} z={4} />
      <Star color={C.pink}  sz={200} top="-6%" right="-6%" rot={18} z={2} />
      <Ring color={C.green} sz={150} bw={8}  bottom="-4%" left="-4%" z={2} />

      <div className="absolute inset-0 z-10 overflow-y-auto">
        <div className="min-h-full flex flex-col justify-center max-w-lg mx-auto px-6 py-20 gap-7">
          <div style={{ textAlign:'center' }}>
            <p style={{ fontSize:'.6rem', fontWeight:800, letterSpacing:'.2em',
              textTransform:'uppercase', color:'rgba(255,255,255,.25)', marginBottom:8 }}>
              Verity Wrapped {year}
            </p>
            <p style={{ fontSize:'clamp(5rem,22vw,10rem)', fontWeight:900, lineHeight:.82,
              color:C.green, letterSpacing:'-.06em', margin:0 }}>{booksRead}</p>
            <p style={{ fontSize:'clamp(1.5rem,7vw,2.5rem)', fontWeight:900,
              color:C.white, letterSpacing:'-.03em', margin:0 }}>cuốn sách.</p>
          </div>
          <div>
            {[
              { l:'Trang đã đọc',      v:totalPages.toLocaleString('vi')||'0' },
              { l:'Thể loại yêu thích', v:favoriteGenre?.genre??'—' },
              { l:'Chuỗi dài nhất',    v:`${longestStreak} tuần` },
              { l:'Tuổi đọc sách',     v:readingAge?`${readingAge.avgYear} · ${readingAge.era}`:'—' },
              { l:'Nơi đọc sách',      v:`${readingPlace.emoji} ${readingPlace.place}` },
              { l:'Personality',        v:`${personality.emoji} ${personality.title}` },
            ].map((s,i,arr)=>(
              <div key={s.l} style={{ display:'flex', justifyContent:'space-between', padding:'13px 0',
                borderBottom: i<arr.length-1 ? '1px solid rgba(255,255,255,.08)' : 'none' }}>
                <span style={{ fontSize:'.88rem', color:'rgba(255,255,255,.4)', fontWeight:600 }}>{s.l}</span>
                <span style={{ fontSize:'.88rem', fontWeight:900, color:C.white,
                  textAlign:'right', maxWidth:'55%' }}>{s.v}</span>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            <button onClick={onReplay} className="w-full rounded-full font-black text-sm"
              style={{ background:C.green, color:C.black, padding:'14px 0', border:'none', cursor:'pointer' }}>
              Xem lại từ đầu
            </button>
            <div style={{ display:'flex', gap:10 }}>
              <Link to="/kham-pha" className="flex-1 text-center rounded-full font-black text-sm"
                style={{ background:'rgba(255,255,255,.07)', color:'rgba(255,255,255,.45)',
                  padding:'12px 0', border:'1px solid rgba(255,255,255,.1)' }}>Khám phá</Link>
              <Link to="/tu-sach" className="flex-1 text-center rounded-full font-black text-sm"
                style={{ background:'rgba(255,255,255,.07)', color:'rgba(255,255,255,.45)',
                  padding:'12px 0', border:'1px solid rgba(255,255,255,.1)' }}>Tủ sách</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────────────────────
export default function WrappedPage() {
  const { user } = useAuth(); const { shelf } = useShelf();
  const { openLogin } = useModal(); const navigate = useNavigate();

  const [phase, setPhase] = useState<'intro'|'story'|'outro'>('intro');
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const year = new Date().getFullYear();
  const reviews = useMemo(() => getAllReviews(), []);

  const totalPages    = useMemo(() => getTotalPages(shelf, BOOKS, year),                              [shelf,year]);
  const booksRead     = useMemo(() => getBooksReadThisYear(shelf, year),                              [shelf,year]);
  const favoriteGenre = useMemo(() => getFavoriteGenre(shelf, BOOKS, year),                           [shelf,year]);
  const longestStreak = useMemo(() => getLongestStreak(shelf),                                        [shelf]);
  const topBook       = useMemo(() => user ? getTopRatedBook(reviews, BOOKS, user.name, year) : null, [reviews,user,year]);
  const topAuthor     = useMemo(() => getFavoriteAuthor(shelf, BOOKS, year),                          [shelf,year]);
  const busiestMonth  = useMemo(() => getBusiestMonth(shelf, year),                                   [shelf,year]);
  const trendingRead  = useMemo(() => getTrendingBooksRead(shelf, BOOKS, year),                       [shelf,year]);
  const personality   = useMemo(() => getReadingPersonality(shelf, BOOKS, year),                      [shelf,year]);
  const readingAge    = useMemo(() => getReadingAge(shelf, year),                                     [shelf,year]);
  const readingPlace  = useMemo(() => getReadingPlace(shelf),                                         [shelf]);

  const goal = user?.yearlyGoal ?? 12;
  const pct  = Math.min(100, Math.round((booksRead/goal)*100));
  const readingHours = Math.round(totalPages/30);
  const firstName = user?.name.split(' ').pop() ?? 'bạn';

  type Slide = { node:React.ReactNode; light:boolean };
  const slides = useMemo((): Slide[] => {
    const list: Slide[] = [];

    list.push({ light:false, node:<SlidePages key={`p-${animKey}`} pages={totalPages}
      hours={readingHours} active={phase==='story'&&current===0} /> });

    list.push({ light:true, node:<SlideBooks key={`b-${animKey}`} count={booksRead}
      goal={goal} pct={pct} active={phase==='story'&&current===1} year={year} /> });

    list.push({ light:false, node:<SlideGenre key={`g-${animKey}`}
      genre={favoriteGenre?.genre??null} count={favoriteGenre?.count??0} /> });

    list.push({ light:true, node:<SlideStreak key={`s-${animKey}`} streak={longestStreak}
      active={phase==='story'&&current===3} /> });

    list.push({ light:true, node:<SlideAge key={`a-${animKey}`} readingAge={readingAge}
      active={phase==='story'&&current===4} /> });

    list.push({ light:false, node:<SlidePlace key={`pl-${animKey}`} place={readingPlace} /> });

    if (topAuthor) list.push({ light:false, node:
      <SlideAuthor key={`au-${animKey}`} author={topAuthor.author}
        count={topAuthor.count} year={year} /> });

    if (topBook) list.push({ light:true, node:
      <SlideTopBook key={`tb-${animKey}`} book={topBook} /> });

    if (busiestMonth) list.push({ light:false, node:
      <SlideBusiest key={`bu-${animKey}`} month={busiestMonth.month}
        count={busiestMonth.count} trending={trendingRead} /> });

    const readBooks = shelf
      .filter(e=>e.status==='read'&&e.finishedAt&&new Date(e.finishedAt).getFullYear()===year)
      .slice(0,5)
      .map((e,i) => {
        const b = BOOKS.find(b=>b.id===e.bookId);
        return { rank:i+1, label:b?.title??e.bookId, sub:b?.author,
          bookId:e.bookId, gradient:b?.gradient };
      });

    if (readBooks.length>0) {
      list.push({ light:true, node:
        <SlideOpenBook key={`ob-${animKey}`} title="Sách bạn đọc năm nay" items={readBooks} /> });
      list.push({ light:false, node:
        <SlideRankingList key={`rl-${animKey}`} title="Top cuốn sách của bạn" items={readBooks} /> });
    }

    list.push({ light:true, node:
      <SlidePersonality key={`pe-${animKey}`} p={personality} books={booksRead} year={year} /> });

    list.push({ light:false, node:
      <SlideShare key={`sh-${animKey}`} year={year} name={user?.name??'bạn'}
        booksRead={booksRead} goal={goal} totalPages={totalPages}
        genre={favoriteGenre} streak={longestStreak} personality={personality} /> });

    return list;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animKey, totalPages, booksRead, pct, goal, favoriteGenre, longestStreak,
      topAuthor, topBook, busiestMonth, trendingRead, personality,
      readingHours, year, user, shelf, readingAge, readingPlace, phase, current]);

  const total = slides.length;

  const goNext = useCallback(() => {
    if (current<total-1) { setCurrent(c=>c+1); setAnimKey(k=>k+1); }
    else setPhase('outro');
  }, [current, total]);
  const goPrev = useCallback(() => {
    if (current>0) { setCurrent(c=>c-1); setAnimKey(k=>k+1); }
  }, [current]);

  useEffect(() => {
    if (phase!=='story') return;
    const h = (e:KeyboardEvent) => {
      if (e.key==='ArrowRight') goNext();
      if (e.key==='ArrowLeft')  goPrev();
      if (e.key==='Escape')     navigate('/tu-sach');
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [phase, goNext, goPrev, navigate]);

  // ── Guard ──────────────────────────────────────────────────────────────────
  if (!user) {
    return (
      <div className="fixed inset-0 overflow-hidden" style={{ background:C.green }}>
        <Checker c1={C.green} c2={C.lime} size={52} op={.5} />
        <Star color={C.pink} sz={340} top="-10%" left="50%" rot={10} z={2} />
        <div style={{ position:'absolute', inset:0, zIndex:10, display:'flex',
          flexDirection:'column', alignItems:'center', justifyContent:'center',
          padding:'0 24px', textAlign:'center', gap:20 }}>
          <div style={{ width:48, height:48, borderRadius:'50%', background:C.black,
            display:'flex', alignItems:'center', justifyContent:'center' }}>
            <span style={{ fontWeight:900, color:C.green, fontSize:20, lineHeight:1 }}>v</span>
          </div>
          <h1 style={{ fontWeight:900, fontSize:'clamp(2.2rem,10vw,4rem)',
            color:C.black, letterSpacing:'-.04em', margin:0 }}>Wrapped {year}</h1>
          <p style={{ fontSize:'.95rem', fontWeight:700, color:'rgba(0,0,0,.55)',
            maxWidth:'26ch', lineHeight:1.4, margin:0 }}>
            Đăng nhập để xem hành trình đọc sách cả năm.
          </p>
          <button onClick={() => openLogin()} style={{ background:C.black, color:C.green,
            padding:'14px 36px', borderRadius:999, fontWeight:900, fontSize:'.9rem',
            border:'none', cursor:'pointer' }}>Đăng nhập</button>
          <button onClick={() => navigate(-1)} style={{ fontSize:'.82rem', fontWeight:700,
            color:'rgba(0,0,0,.4)', background:'none', border:'none', cursor:'pointer' }}>
            ← Quay lại
          </button>
        </div>
      </div>
    );
  }

  // ── Intro ──────────────────────────────────────────────────────────────────
  if (phase==='intro') {
    return (
      <div className="fixed inset-0 overflow-hidden">
        <SlideIntro year={year} name={firstName} />
        <div style={{ position:'absolute', bottom:50, left:0, right:0, zIndex:30,
          display:'flex', flexDirection:'column', alignItems:'center', gap:14 }}>
          <button onClick={() => { setCurrent(0); setAnimKey(0); setPhase('story'); }}
            style={{ background:C.black, color:C.green, padding:'14px 44px', borderRadius:999,
              fontWeight:900, fontSize:'.9rem', border:'none', cursor:'pointer',
              animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) .5s both' }}>
            Bắt đầu →
          </button>
          <button onClick={() => navigate('/tu-sach')}
            style={{ fontSize:'.72rem', fontWeight:800, color:'rgba(0,0,0,.4)',
              letterSpacing:'.12em', textTransform:'uppercase',
              background:'none', border:'none', cursor:'pointer',
              animation:'fadeUp .5s cubic-bezier(.16,1,.3,1) .65s both' }}>
            Bỏ qua
          </button>
        </div>
      </div>
    );
  }

  // ── Outro ──────────────────────────────────────────────────────────────────
  if (phase==='outro') {
    return (
      <OutroScreen year={year} booksRead={booksRead} totalPages={totalPages}
        favoriteGenre={favoriteGenre} longestStreak={longestStreak}
        readingAge={readingAge} readingPlace={readingPlace} personality={personality}
        navigate={navigate}
        onReplay={() => { setCurrent(0); setAnimKey(0); setPhase('story'); }} />
    );
  }

  // ── Story ──────────────────────────────────────────────────────────────────
  const { node, light } = slides[current];
  return (
    <div className="fixed inset-0">
      <div className="absolute inset-0">{node}</div>
      {/* Progress bar */}
      <div style={{ position:'absolute', top:0, left:0, right:0, zIndex:40 }}>
        <ProgBar cur={current} tot={total} light={light} />
      </div>
      {/* Top nav */}
      <div style={{ position:'absolute', top:20, left:14, right:14, zIndex:40,
        display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <button onClick={goPrev} disabled={current===0} aria-label="Quay lại"
          style={{ width:36, height:36, borderRadius:'50%', border:'none',
            background: light?'rgba(255,255,255,.18)':'rgba(0,0,0,.14)',
            cursor: current===0?'default':'pointer', display:'flex',
            alignItems:'center', justifyContent:'center',
            opacity: current===0?0:1, transition:'opacity .2s' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke={light?C.white:C.black} strokeWidth={2.5}>
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div style={{ width:28, height:28, borderRadius:'50%',
          background: light?'rgba(255,255,255,.18)':'rgba(0,0,0,.12)',
          display:'flex', alignItems:'center', justifyContent:'center' }}>
          <span style={{ fontWeight:900, color:light?C.white:C.black, fontSize:13, lineHeight:1 }}>v</span>
        </div>
        <button onClick={() => navigate('/tu-sach')} aria-label="Thoát"
          style={{ width:36, height:36, borderRadius:'50%', border:'none',
            background: light?'rgba(255,255,255,.18)':'rgba(0,0,0,.14)',
            cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke={light?C.white:C.black} strokeWidth={2.5}>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      {/* Next button */}
      <div style={{ position:'absolute', bottom:18, left:0, right:0, zIndex:40,
        display:'flex', justifyContent:'center' }}>
        <button onClick={goNext}
          style={{ background:light?C.white:C.black, color:light?C.black:C.white,
            padding:'10px 24px', borderRadius:999, fontWeight:900, fontSize:'.85rem',
            border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:8 }}>
          {current<total-1 ? 'Tiếp' : 'Xem tổng kết'}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth={2.5}>
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <TapZones onNext={goNext} onPrev={goPrev} />
    </div>
  );
}
