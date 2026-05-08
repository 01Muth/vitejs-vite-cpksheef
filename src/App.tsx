import { useState } from "react";

// ─── THEMES ──────────────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    label: "Dark", icon: "🌑",
    bg: "#12131A", surface: "#1C1E28", surface2: "#252836",
    border: "#2E3245", borderStrong: "#424660",
    text: "#E8EAF6", textMuted: "#8890AA", textFaint: "#4A5070",
    headerBg: "#181A24", warnBg: "#221A08", warnBorder: "#4A3810",
    warnText: "#D4A84B", progressTrack: "#252836", badgeBg: "#252836", badgeText: "#7880A0",
    restDone: "#1A2035", modalBg: "#1C1E28",
  },
  dim: {
    label: "Dim", icon: "🌓",
    bg: "#1E2028", surface: "#272A34", surface2: "#2E3240",
    border: "#343848", borderStrong: "#505470",
    text: "#E2E4EE", textMuted: "#8890AA", textFaint: "#555D75",
    headerBg: "#22252F", warnBg: "#2A2210", warnBorder: "#4A3A10",
    warnText: "#D4A84B", progressTrack: "#333A50", badgeBg: "#2A2F3E", badgeText: "#9AA0B8",
    restDone: "#1E2535", modalBg: "#1A1D25",
  },
  light: {
    label: "Light", icon: "☀️",
    bg: "#F5F5FA", surface: "#FFFFFF", surface2: "#F0F0F8",
    border: "#E4E4EE", borderStrong: "#C8C8DC",
    text: "#1A1A2E", textMuted: "#555570", textFaint: "#AAAACC",
    headerBg: "#FFFFFF", warnBg: "#FFF8EC", warnBorder: "#F5C869",
    warnText: "#A07010", progressTrack: "#E4E4EE", badgeBg: "#F0F0F8", badgeText: "#778",
    restDone: "#E8EAF6", modalBg: "#FFFFFF",
  },
};

const FONT_SIZES = [{ s: 0.88 }, { s: 1 }, { s: 1.14 }];

// ─── MUSCLE COLORS ────────────────────────────────────────────────────────────
const MC = {
  "Chest":"#E8614A","Triceps":"#F4845F","Quadriceps":"#4CAF7D","Hamstrings":"#2E8B57",
  "Glutes":"#66BB6A","Calves":"#81C784","Lats":"#E8A23A","Rhomboids":"#F5B942",
  "Biceps":"#D4822A","Forearms":"#C4762A","Shoulders":"#B067D4","Core":"#9C4DCC","Upper Back":"#7B3FA8",
};

// ─── EXERCISE LIBRARY ─────────────────────────────────────────────────────────
const EXLIB = {
  "DB Floor Press":{ muscles:["Chest","Triceps"], desc:"Gerakan press dada di lantai. Lebih aman dari bench press, baik untuk bahu dan punggung.", how:"Baring di lantai, lutut ditekuk. Pegang dumbel setinggi dada, dorong ke atas hingga siku lurus, turunkan perlahan sampai siku menyentuh lantai.", yt:"https://www.youtube.com/results?search_query=dumbbell+floor+press+beginners" },
  "DB Chest Fly (Floor)":{ muscles:["Chest"], desc:"Gerakan isolasi untuk merentangkan otot dada. Versi lantai lebih aman untuk bahu.", how:"Baring di lantai, pegang dumbel di atas dada. Rentangkan lengan ke samping dengan siku sedikit bengkok, rasakan tarikan di dada, lalu tutup kembali.", yt:"https://www.youtube.com/results?search_query=dumbbell+chest+fly+floor+beginners" },
  "DB Overhead Tricep Ext.":{ muscles:["Triceps"], desc:"Gerakan isolasi trisep dengan memegang satu dumbel di atas kepala menggunakan kedua tangan — tetap simetris.", how:"Pegang 1 dumbel dengan kedua tangan di atas kepala. Tekuk siku ke belakang sampai dumbel turun di belakang kepala, lalu luruskan kembali.", yt:"https://www.youtube.com/results?search_query=dumbbell+overhead+tricep+extension+beginners" },
  "DB Tricep Kickback (Bilateral)":{ muscles:["Triceps"], desc:"Kickback menggunakan kedua tangan bersamaan untuk menjaga beban simetris.", how:"Condongkan badan ke depan 45°, siku ditekuk 90°. Dorong dumbel ke belakang hingga lengan lurus, tahan 1 detik, kembali.", yt:"https://www.youtube.com/results?search_query=dumbbell+tricep+kickback+both+arms+beginners" },
  "DB Close-Grip Press":{ muscles:["Triceps","Chest"], desc:"Variasi floor press pegangan sempit yang lebih fokus ke trisep. Bagus sebagai finisher.", how:"Baring di lantai, pegang dumbel berdekatan di tengah dada. Dorong ke atas lurus, siku tetap rapat ke badan saat turun. Turunkan perlahan.", yt:"https://www.youtube.com/results?search_query=dumbbell+close+grip+floor+press+triceps" },
  "DB Tricep Dip (Chair)":{ muscles:["Triceps"], desc:"Bodyweight tricep dip pakai kursi. Efektif sebagai finisher trisep, simetris dan aman.", how:"Duduk di tepi kursi, tangan di tepi kursi. Geser pinggul ke depan, turunkan badan tekuk siku ~90°, dorong kembali ke atas.", yt:"https://www.youtube.com/results?search_query=tricep+dips+chair+beginners" },
  "DB Goblet Squat":{ muscles:["Quadriceps","Glutes"], desc:"Squat paling aman dan simetris. Sangat direkomendasikan untuk skoliosis.", how:"Pegang 1 dumbel vertikal di depan dada dengan kedua tangan. Turunkan pinggul lurus ke bawah seperti duduk di kursi, lutut sejajar jari kaki.", yt:"https://www.youtube.com/results?search_query=dumbbell+goblet+squat+beginners+form" },
  "DB Romanian Deadlift":{ muscles:["Hamstrings","Glutes"], desc:"Hip hinge untuk paha belakang dan bokong. Punggung HARUS lurus, tidak boleh membulat.", how:"Berdiri pegang dumbel di kedua tangan. Condongkan badan ke depan dorong pinggul ke belakang, punggung lurus. Turunkan sampai terasa tarikan di hamstring.", yt:"https://www.youtube.com/results?search_query=dumbbell+romanian+deadlift+beginners" },
  "DB Sumo Squat":{ muscles:["Quadriceps","Glutes","Hamstrings"], desc:"Variasi squat kaki lebar, menargetkan bagian dalam paha dan bokong lebih intensif.", how:"Kaki lebih lebar dari bahu, jari kaki ~45°. Pegang 1 dumbel di tengah dengan kedua tangan. Turunkan pinggul lurus ke bawah.", yt:"https://www.youtube.com/results?search_query=dumbbell+sumo+squat+beginners" },
  "DB Calf Raise":{ muscles:["Calves"], desc:"Gerakan isolasi untuk otot betis. Simpel tapi efektif.", how:"Berdiri tegak, pegang dumbel di kedua tangan secara simetris. Angkat tumit setinggi mungkin, tahan 1 detik, turunkan perlahan.", yt:"https://www.youtube.com/results?search_query=dumbbell+calf+raise+beginners" },
  "DB Bent-Over Row (Bilateral)":{ muscles:["Lats","Rhomboids","Biceps"], desc:"Row kedua tangan bersamaan — krusial untuk skoliosis agar beban tidak asimetris.", how:"Pegang dumbel di kedua tangan, condong ke depan 45° punggung lurus seperti papan. Tarik dumbel ke perut, siku ditarik ke belakang. Jangan twist.", yt:"https://www.youtube.com/results?search_query=dumbbell+bent+over+row+both+arms+beginners" },
  "DB Reverse Fly":{ muscles:["Rhomboids","Upper Back","Shoulders"], desc:"Untuk punggung atas dan bahu belakang. Membantu memperbaiki postur membungkuk.", how:"Condong ke depan 45°, lengan menggantung. Rentangkan kedua lengan ke samping seperti sayap, squeeze punggung atas. Turunkan perlahan.", yt:"https://www.youtube.com/results?search_query=dumbbell+reverse+fly+beginners" },
  "DB Bicep Curl (Kedua Tangan)":{ muscles:["Biceps","Forearms"], desc:"Curl klasik kedua tangan bersamaan untuk menjaga beban simetris.", how:"Berdiri tegak, telapak menghadap ke depan. Angkat keduanya bersamaan tekuk siku sampai setinggi bahu. Turunkan perlahan.", yt:"https://www.youtube.com/results?search_query=dumbbell+bicep+curl+both+arms+simultaneously" },
  "DB Hammer Curl":{ muscles:["Biceps","Forearms"], desc:"Variasi curl posisi dumbel vertikal. Melatih brachialis dan forearm lebih intensif.", how:"Pegang dumbel posisi vertikal (ibu jari di atas). Angkat kedua sisi bersamaan tekuk siku, siku tetap di samping badan.", yt:"https://www.youtube.com/results?search_query=dumbbell+hammer+curl+beginners" },
  "DB Shoulder Press":{ muscles:["Shoulders","Triceps"], desc:"Gerakan pressing untuk bahu. Duduk lebih disarankan untuk penderita skoliosis.", how:"Duduk tegak. Angkat dumbel setinggi bahu telapak ke depan. Dorong ke atas hingga siku lurus, turunkan perlahan.", yt:"https://www.youtube.com/results?search_query=dumbbell+shoulder+press+seated+beginners" },
  "DB Lateral Raise":{ muscles:["Shoulders"], desc:"Isolasi untuk deltoid samping. Bantu awareness postur simetris.", how:"Berdiri tegak, dumbel di samping. Angkat kedua lengan ke samping setinggi bahu dengan siku sedikit bengkok. Turunkan perlahan.", yt:"https://www.youtube.com/results?search_query=dumbbell+lateral+raise+beginners" },
  "Dead Bug":{ muscles:["Core"], desc:"Salah satu latihan core terbaik untuk skoliosis. Melatih deep core tanpa tekanan pada tulang belakang.", how:"Berbaring, angkat lengan lurus ke atas, lutut 90° di udara. Turunkan lengan kanan + kaki kiri perlahan buang napas. Punggung bawah HARUS menempel lantai.", yt:"https://www.youtube.com/results?search_query=dead+bug+exercise+beginners+core" },
  "Bird Dog":{ muscles:["Core","Glutes","Upper Back"], desc:"Latihan stabilitas tulang belakang, sangat direkomendasikan untuk skoliosis.", how:"Merangkak, tangan di bawah bahu, lutut di bawah pinggul. Rentangkan lengan kanan + kaki kiri lurus, tahan 2–3 detik. Kembali perlahan, ganti sisi.", yt:"https://www.youtube.com/results?search_query=bird+dog+exercise+beginners+back" },
  "Plank":{ muscles:["Core","Shoulders"], desc:"Gerakan isometrik untuk memperkuat core secara keseluruhan tanpa twisting — aman untuk skoliosis.", how:"Posisi push-up tapi tumpuan di siku dan ujung kaki. Jaga tubuh lurus seperti papan dari kepala ke tumit. Tahan selama mungkin.", yt:"https://www.youtube.com/results?search_query=plank+exercise+beginners+form" },
  "DB Arnold Press":{ muscles:["Shoulders"], desc:"Variasi shoulder press yang melatih seluruh deltoid (depan, samping, belakang) sekaligus.", how:"Duduk, pegang dumbel di depan wajah telapak ke dalam. Sambil mendorong ke atas, putar telapak ke depan. Turunkan balik ke posisi awal.", yt:"https://www.youtube.com/results?search_query=dumbbell+arnold+press+beginners" },
  "DB Front Raise":{ muscles:["Shoulders"], desc:"Isolasi untuk deltoid depan (anterior deltoid). Komplemen yang bagus untuk lateral raise.", how:"Berdiri tegak, dumbel di depan paha. Angkat kedua lengan lurus ke depan setinggi bahu, tahan 1 detik, turunkan perlahan.", yt:"https://www.youtube.com/results?search_query=dumbbell+front+raise+beginners" },
  "DB Lunge":{ muscles:["Quadriceps","Glutes","Hamstrings"], desc:"Gerakan lunge dengan dumbel. Catatan: lakukan KEDUA sisi sama banyak untuk keseimbangan.", how:"Berdiri tegak pegang dumbel di kedua tangan. Langkahkan satu kaki ke depan, turunkan lutut belakang hampir menyentuh lantai. Kembali dan ganti sisi.", yt:"https://www.youtube.com/results?search_query=dumbbell+lunge+beginners+form" },
};

const ALL_EXERCISES = Object.keys(EXLIB);

// ─── DEFAULT PROGRAM ──────────────────────────────────────────────────────────
const DEFAULT_PROGRAMS = [
  {
    id: "scoliosis-beginner",
    name: "Pemula Skoliosis",
    desc: "Program 6 hari aman skoliosis, full body coverage",
    color: "#8B44CC",
    days: [
      { id:"mon", label:"Sen", focus:"Chest & Triceps", tag:"Upper Body", accent:"#E8614A", rest:false, warning:null, exercises:["DB Floor Press","DB Chest Fly (Floor)","DB Overhead Tricep Ext.","DB Tricep Kickback (Bilateral)","DB Close-Grip Press","DB Tricep Dip (Chair)"] },
      { id:"tue", label:"Sel", focus:"Legs & Glutes", tag:"Lower Body", accent:"#2E8B57", rest:false, warning:null, exercises:["DB Goblet Squat","DB Romanian Deadlift","DB Sumo Squat","DB Calf Raise"] },
      { id:"wed", label:"Rab", focus:"Rest Aktif", tag:"Rest Day", accent:"#7B8AB8", rest:true, restActivities:["Peregangan 15–20 menit (fokus punggung & bahu)","Jalan kaki santai 20–30 menit"], exercises:[] },
      { id:"thu", label:"Kam", focus:"Back & Biceps", tag:"Upper Body", accent:"#C47D1A", rest:false, warning:"Pastikan SEMUA gerakan pakai kedua tangan bersamaan & punggung lurus. Hindari rotasi.", exercises:["DB Bent-Over Row (Bilateral)","DB Reverse Fly","DB Bicep Curl (Kedua Tangan)","DB Hammer Curl"] },
      { id:"fri", label:"Jum", focus:"Shoulders & Core", tag:"Upper + Core", accent:"#8B44CC", rest:false, warning:"Core kuat = pelindung alami tulang belakang. Dead Bug & Bird Dog adalah prioritas!", exercises:["DB Shoulder Press","DB Lateral Raise","Dead Bug","Bird Dog"] },
      { id:"sat", label:"Sab", focus:"Full Body Ringan", tag:"Full Body", accent:"#0891B2", rest:false, warning:null, exercises:["DB Goblet Squat","DB Floor Press","DB Bent-Over Row (Bilateral)","DB Shoulder Press"] },
      { id:"sun", label:"Min", focus:"Total Rest", tag:"Rest Day", accent:"#888", rest:true, restActivities:["Istirahat total atau yoga ringan","Tidur 7–8 jam untuk pemulihan otot"], exercises:[] },
    ],
  },
];

const DEFAULT_SETS_REPS = {
  "DB Floor Press":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Chest Fly (Floor)":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Overhead Tricep Ext.":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Tricep Kickback (Bilateral)":{ sets:3, reps:"12–15", rest:"45 dtk" },
  "DB Close-Grip Press":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Tricep Dip (Chair)":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Goblet Squat":{ sets:3, reps:"12–15", rest:"60 dtk" },
  "DB Romanian Deadlift":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Sumo Squat":{ sets:3, reps:"12–15", rest:"60 dtk" },
  "DB Calf Raise":{ sets:3, reps:"15–20", rest:"45 dtk" },
  "DB Bent-Over Row (Bilateral)":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Reverse Fly":{ sets:3, reps:"12–15", rest:"60 dtk" },
  "DB Bicep Curl (Kedua Tangan)":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Hammer Curl":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Shoulder Press":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Lateral Raise":{ sets:3, reps:"12–15", rest:"45 dtk" },
  "Dead Bug":{ sets:3, reps:"8–10/sisi", rest:"60 dtk" },
  "Bird Dog":{ sets:3, reps:"8–10/sisi", rest:"60 dtk" },
  "Plank":{ sets:3, reps:"30–45 dtk", rest:"60 dtk" },
  "DB Arnold Press":{ sets:3, reps:"10–12", rest:"60 dtk" },
  "DB Front Raise":{ sets:3, reps:"12–15", rest:"45 dtk" },
  "DB Lunge":{ sets:3, reps:"10/sisi", rest:"60 dtk" },
};

const DAY_TEMPLATES = [
  { id:"mon", label:"Sen", defaultFocus:"Hari 1", defaultAccent:"#E8614A" },
  { id:"tue", label:"Sel", defaultFocus:"Hari 2", defaultAccent:"#2E8B57" },
  { id:"wed", label:"Rab", defaultFocus:"Hari 3", defaultAccent:"#0891B2" },
  { id:"thu", label:"Kam", defaultFocus:"Hari 4", defaultAccent:"#C47D1A" },
  { id:"fri", label:"Jum", defaultFocus:"Hari 5", defaultAccent:"#8B44CC" },
  { id:"sat", label:"Sab", defaultFocus:"Hari 6", defaultAccent:"#E8614A" },
  { id:"sun", label:"Min", defaultFocus:"Rest", defaultAccent:"#888" },
];

const ACCENT_OPTIONS = ["#E8614A","#2E8B57","#0891B2","#C47D1A","#8B44CC","#E8A23A","#D4822A","#66BB6A"];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function getTodayId() { return ["sun","mon","tue","wed","thu","fri","sat"][new Date().getDay()]; }
function getDateKey(d) { return d.toISOString().slice(0,10); }
function getDayId(d) { return ["sun","mon","tue","wed","thu","fri","sat"][d.getDay()]; }
function getDaysInMonth(y,m) { return new Date(y,m+1,0).getDate(); }
function getFirstDay(y,m) { return new Date(y,m,1).getDay(); }
let _store = {};
function loadStore() { return _store; }
function saveStore(s) { _store = { ..._store, ...s }; }

// ─── MUSCLE TAG ───────────────────────────────────────────────────────────────
function MuscleTag({ muscle }) {
  const c = MC[muscle] || "#888";
  return <span style={{ display:"inline-block", background:c+"20", border:`1px solid ${c}55`, color:c, fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:20 }}>{muscle}</span>;
}

// ─── EXERCISE CARD ────────────────────────────────────────────────────────────
function ExerciseCard({ name, checked, onToggle, accent, T, fs, sr }) {
  const [open, setOpen] = useState(false);
  const ref = EXLIB[name];
  return (
    <div style={{ background: checked ? accent+"18" : T.surface, border:`1.5px solid ${checked ? accent+"70" : T.border}`, borderRadius:12, overflow:"hidden", transition:"all 0.2s", boxShadow: checked ? `0 2px 8px ${accent}20` : "none" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px" }}>
        <button onClick={() => onToggle(name)} style={{ width:22, height:22, borderRadius:6, border:`2px solid ${checked ? accent : T.borderStrong}`, background: checked ? accent : "transparent", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexShrink:0, transition:"all 0.2s" }}>
          {checked && <span style={{ color:"#fff", fontSize:12, lineHeight:1 }}>✓</span>}
        </button>
        <div style={{ flex:1 }}>
          <p style={{ fontWeight:700, fontSize:fs(13.5), color: checked ? accent : T.text, textDecoration: checked ? "line-through" : "none", opacity: checked ? 0.65 : 1, marginBottom:4, transition:"all 0.2s" }}>{name}</p>
          {ref && <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>{ref.muscles.map(m => <MuscleTag key={m} muscle={m}/>)}</div>}
        </div>
        {sr && (
          <div style={{ textAlign:"right", flexShrink:0 }}>
            <p style={{ fontSize:fs(11), fontWeight:800, color:accent }}>{sr.sets}×{sr.reps}</p>
            <p style={{ fontSize:fs(9.5), color:T.textFaint }}>rest {sr.rest}</p>
          </div>
        )}
        {ref && <button onClick={() => setOpen(!open)} style={{ width:26, height:26, borderRadius:7, border:`1.5px solid ${open ? accent : T.border}`, background: open ? accent+"20" : "transparent", color: open ? accent : T.textMuted, fontSize:12, cursor:"pointer", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }}>{open ? "✕" : "ℹ"}</button>}
      </div>
      {ref && open && (
        <div style={{ borderTop:`1px solid ${accent}30`, padding:"12px 14px 14px", background:accent+"08" }}>
          <p style={{ fontSize:fs(12.5), color:T.textMuted, lineHeight:1.7, marginBottom:10 }}>{ref.desc}</p>
          <div style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:8, padding:"10px 12px", marginBottom:10 }}>
            <p style={{ fontSize:fs(10), fontWeight:700, color:T.textFaint, letterSpacing:1, textTransform:"uppercase", marginBottom:5 }}>Cara Melakukan</p>
            <p style={{ fontSize:fs(12.5), color:T.text, lineHeight:1.75 }}>{ref.how}</p>
          </div>
          <a href={ref.yt} target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex", alignItems:"center", gap:6, background:"#FF0000", color:"#fff", fontSize:fs(11.5), fontWeight:700, padding:"6px 12px", borderRadius:7, textDecoration:"none" }}>▶ Lihat Video Referensi</a>
        </div>
      )}
    </div>
  );
}

// ─── CALENDAR VIEW ────────────────────────────────────────────────────────────
function CalendarView({ store, onClose, T, fs }) {
  const today = new Date();
  const [yr, setYr] = useState(today.getFullYear());
  const [mo, setMo] = useState(today.getMonth());
  const MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
  const DLABELS = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
  const dim = getDaysInMonth(yr, mo);
  const first = getFirstDay(yr, mo);
  const todayKey = getDateKey(today);
  const cells = [...Array(first).fill(null), ...Array.from({length:dim},(_,i)=>i+1)];
  const doneCount = Object.values(store).filter(v=>v.dayDone).length;
  const partialCount = Object.values(store).filter(v=>!v.dayDone && v.completed?.length > 0).length;

  function getStatus(d) {
    if (!d) return null;
    const date = new Date(yr, mo, d);
    const key = getDateKey(date);
    const dayId = getDayId(date);
    const data = store[key];
    const isRest = dayId === "wed" || dayId === "sun";
    if (isRest) return date <= today ? "rest" : "future";
    if (!data) return date < today ? "missed" : "future";
    if (data.dayDone) return "done";
    if (data.completed?.length > 0) return "partial";
    return date < today ? "missed" : "future";
  }

  const S = { done:{bg:"#4CAF7D",text:"#fff",sym:"✓"}, partial:{bg:"#F5B942",text:"#fff",sym:"~"}, missed:{bg:"#FF6B6B30",text:"#E87070",sym:"✕"}, rest:{bg:T.surface2,text:T.textFaint,sym:"—"}, future:{bg:"transparent",text:T.textFaint,sym:""} };

  function prevMo() { if(mo===0){setMo(11);setYr(y=>y-1);}else setMo(m=>m-1); }
  function nextMo() { if(mo===11){setMo(0);setYr(y=>y+1);}else setMo(m=>m+1); }

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", display:"flex", alignItems:"flex-end", justifyContent:"center", zIndex:100 }} onClick={onClose}>
      <div style={{ background:T.modalBg, borderRadius:"20px 20px 0 0", width:"100%", maxWidth:500, padding:"20px 18px 36px", boxShadow:"0 -8px 40px rgba(0,0,0,0.4)", maxHeight:"90vh", overflowY:"auto" }} onClick={e=>e.stopPropagation()}>
        <div style={{ width:36, height:4, background:T.border, borderRadius:2, margin:"0 auto 16px" }}/>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <h3 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:fs(20), color:T.text }}>Progress Kalender</h3>
          <button onClick={onClose} style={{ background:"none", border:"none", fontSize:18, cursor:"pointer", color:T.textMuted }}>✕</button>
        </div>
        {/* Stats */}
        <div style={{ display:"flex", gap:8, marginBottom:16 }}>
          {[{label:"Selesai",val:doneCount,c:"#4CAF7D"},{label:"Sebagian",val:partialCount,c:"#F5B942"},{label:"Total Sesi",val:doneCount+partialCount,c:"#8B44CC"}].map(s=>(
            <div key={s.label} style={{ flex:1, background:s.c+"15", border:`1px solid ${s.c}30`, borderRadius:10, padding:"10px 0", textAlign:"center" }}>
              <p style={{ fontSize:fs(22), fontWeight:800, color:s.c }}>{s.val}</p>
              <p style={{ fontSize:fs(10), color:T.textMuted, fontWeight:600 }}>{s.label}</p>
            </div>
          ))}
        </div>
        {/* Month nav */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
          <button onClick={prevMo} style={{ background:T.surface2, border:"none", borderRadius:8, width:32, height:32, cursor:"pointer", color:T.text, fontSize:16 }}>‹</button>
          <p style={{ fontWeight:700, fontSize:fs(14), color:T.text }}>{MONTHS[mo]} {yr}</p>
          <button onClick={nextMo} style={{ background:T.surface2, border:"none", borderRadius:8, width:32, height:32, cursor:"pointer", color:T.text, fontSize:16 }}>›</button>
        </div>
        {/* Day headers */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:3, marginBottom:4 }}>
          {DLABELS.map(l=><div key={l} style={{ textAlign:"center", fontSize:fs(10), fontWeight:700, color:T.textFaint }}>{l}</div>)}
        </div>
        {/* Grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:3 }}>
          {cells.map((d,i)=>{
            const status = getStatus(d);
            const s = status ? S[status] : null;
            const isToday = d && getDateKey(new Date(yr,mo,d)) === todayKey;
            return (
              <div key={i} style={{ aspectRatio:"1", borderRadius:8, background:s?.bg||"transparent", border:isToday ? "2px solid #8B44CC" : "2px solid transparent", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                {d && <><span style={{ fontSize:fs(11), fontWeight:isToday?800:500, color:s?.text||T.textFaint, lineHeight:1.2 }}>{d}</span>{s?.sym&&<span style={{ fontSize:fs(9), color:s.text, fontWeight:700 }}>{s.sym}</span>}</>}
              </div>
            );
          })}
        </div>
        {/* Legend */}
        <div style={{ display:"flex", gap:12, marginTop:14, flexWrap:"wrap" }}>
          {[{c:"#4CAF7D",label:"Selesai"},{c:"#F5B942",label:"Sebagian"},{c:"#E87070",label:"Terlewat"},{c:T.textFaint,label:"Rest Day"}].map(l=>(
            <div key={l.label} style={{ display:"flex", alignItems:"center", gap:5 }}>
              <div style={{ width:10, height:10, borderRadius:3, background:l.c+"40", border:`1px solid ${l.c}` }}/>
              <span style={{ fontSize:fs(10.5), color:T.textMuted }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── THEME PICKER ─────────────────────────────────────────────────────────────
function ThemePicker({ theme, setTheme, T, fs, onClose }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", display:"flex", alignItems:"flex-end", justifyContent:"center", zIndex:100 }} onClick={onClose}>
      <div style={{ background:T.modalBg, borderRadius:"20px 20px 0 0", width:"100%", maxWidth:500, padding:"20px 18px 36px" }} onClick={e=>e.stopPropagation()}>
        <div style={{ width:36, height:4, background:T.border, borderRadius:2, margin:"0 auto 16px" }}/>
        <h3 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:fs(18), color:T.text, marginBottom:14 }}>Pilih Tema</h3>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {Object.entries(THEMES).map(([key,th])=>(
            <button key={key} onClick={()=>{setTheme(key);onClose();}} style={{ display:"flex", alignItems:"center", gap:14, background: theme===key ? T.surface2 : T.surface, border:`2px solid ${theme===key ? "#8B44CC" : T.border}`, borderRadius:12, padding:"14px 16px", cursor:"pointer", textAlign:"left", transition:"all 0.2s" }}>
              <span style={{ fontSize:24 }}>{th.icon}</span>
              <div style={{ flex:1 }}>
                <p style={{ fontWeight:800, fontSize:fs(15), color:T.text, marginBottom:2 }}>{th.label}</p>
                <div style={{ display:"flex", gap:6 }}>
                  {["bg","surface","surface2","border"].map(k=>(
                    <div key={k} style={{ width:16, height:16, borderRadius:4, background:th[k], border:`1px solid ${th.border}` }}/>
                  ))}
                </div>
              </div>
              {theme===key && <span style={{ color:"#8B44CC", fontSize:20 }}>✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROGRAM MANAGER ─────────────────────────────────────────────────────────
function ProgramManager({ programs, activeProgId, onSelect, onAdd, onDelete, T, fs, onClose }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", display:"flex", alignItems:"flex-end", justifyContent:"center", zIndex:100 }} onClick={onClose}>
      <div style={{ background:T.modalBg, borderRadius:"20px 20px 0 0", width:"100%", maxWidth:500, padding:"20px 18px 36px", maxHeight:"85vh", overflowY:"auto" }} onClick={e=>e.stopPropagation()}>
        <div style={{ width:36, height:4, background:T.border, borderRadius:2, margin:"0 auto 16px" }}/>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h3 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:fs(18), color:T.text }}>Program Saya</h3>
          <button onClick={onClose} style={{ background:"none", border:"none", fontSize:18, cursor:"pointer", color:T.textMuted }}>✕</button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:9, marginBottom:14 }}>
          {programs.map(p=>(
            <div key={p.id} style={{ display:"flex", alignItems:"center", gap:10, background: activeProgId===p.id ? p.color+"18" : T.surface, border:`1.5px solid ${activeProgId===p.id ? p.color+"70" : T.border}`, borderRadius:12, padding:"13px 14px", transition:"all 0.2s" }}>
              <div style={{ width:12, height:12, borderRadius:"50%", background:p.color, flexShrink:0 }}/>
              <div style={{ flex:1 }}>
                <p style={{ fontWeight:800, fontSize:fs(14), color:T.text }}>{p.name}</p>
                <p style={{ fontSize:fs(11.5), color:T.textMuted, marginTop:2 }}>{p.desc}</p>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                {activeProgId!==p.id && (
                  <button onClick={()=>{onSelect(p.id);onClose();}} style={{ background:p.color, color:"#fff", border:"none", borderRadius:8, padding:"6px 12px", fontSize:fs(11.5), fontWeight:700, cursor:"pointer" }}>Pakai</button>
                )}
                {activeProgId===p.id && <span style={{ fontSize:fs(11), fontWeight:700, color:p.color }}>Aktif ✓</span>}
                {programs.length > 1 && p.id !== "scoliosis-beginner" && (
                  <button onClick={()=>onDelete(p.id)} style={{ background:T.surface2, color:"#E87070", border:`1px solid ${T.border}`, borderRadius:8, padding:"6px 8px", fontSize:12, cursor:"pointer" }}>🗑</button>
                )}
              </div>
            </div>
          ))}
        </div>
        <button onClick={onAdd} style={{ width:"100%", background:"#8B44CC", color:"#fff", border:"none", borderRadius:12, padding:"14px", fontSize:fs(14), fontWeight:800, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
          ＋ Buat Program Baru
        </button>
      </div>
    </div>
  );
}

// ─── PROGRAM BUILDER ─────────────────────────────────────────────────────────
function ProgramBuilder({ onSave, onCancel, T, fs }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [color, setColor] = useState("#8B44CC");
  const [days, setDays] = useState(DAY_TEMPLATES.map(dt=>({ ...dt, focus:dt.defaultFocus, accent:dt.defaultAccent, rest:dt.id==="sun", exercises:[], tag:"", warning:"" })));
  const [editDay, setEditDay] = useState(null);
  const [exSearch, setExSearch] = useState("");

  function updateDay(idx, field, val) {
    setDays(ds => ds.map((d,i) => i===idx ? {...d,[field]:val} : d));
  }

  function toggleExercise(dayIdx, exName) {
    setDays(ds => ds.map((d,i) => {
      if(i!==dayIdx) return d;
      const has = d.exercises.includes(exName);
      return {...d, exercises: has ? d.exercises.filter(e=>e!==exName) : [...d.exercises, exName]};
    }));
  }

  const filtered = ALL_EXERCISES.filter(e => e.toLowerCase().includes(exSearch.toLowerCase()));

  function handleSave() {
    if (!name.trim()) return alert("Nama program tidak boleh kosong!");
    const prog = { id: "prog-"+Date.now(), name: name.trim(), desc: desc.trim() || `${days.filter(d=>!d.rest).length} hari latihan / minggu`, color, days };
    onSave(prog);
  }

  if (editDay !== null) {
    const d = days[editDay];
    return (
      <div style={{ position:"fixed", inset:0, background:T.bg, overflowY:"auto", zIndex:200, maxWidth:500, margin:"0 auto" }}>
        <div style={{ padding:"16px 16px 40px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
            <button onClick={()=>setEditDay(null)} style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:9, padding:"7px 12px", cursor:"pointer", color:T.text, fontSize:fs(13), fontWeight:700 }}>← Kembali</button>
            <h3 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:fs(17), color:T.text }}>Edit {d.label} — {d.focus}</h3>
          </div>
          {/* Day name + rest toggle */}
          <div style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:12, padding:"14px", marginBottom:12 }}>
            <label style={{ fontSize:fs(11), fontWeight:700, color:T.textFaint, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:6 }}>Nama Hari</label>
            <input value={d.focus} onChange={e=>updateDay(editDay,"focus",e.target.value)} style={{ width:"100%", background:T.surface2, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"9px 12px", color:T.text, fontSize:fs(13), fontFamily:"'Nunito',sans-serif", outline:"none" }} placeholder="mis: Chest & Back"/>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:10 }}>
              <label style={{ fontSize:fs(12), color:T.textMuted, fontWeight:600 }}>Rest Day?</label>
              <button onClick={()=>updateDay(editDay,"rest",!d.rest)} style={{ background:d.rest?"#4CAF7D":T.surface2, border:`1.5px solid ${d.rest?"#4CAF7D":T.border}`, borderRadius:20, padding:"4px 14px", cursor:"pointer", color:d.rest?"#fff":T.textMuted, fontSize:fs(12), fontWeight:700, transition:"all 0.2s" }}>
                {d.rest ? "Ya ✓" : "Tidak"}
              </button>
            </div>
            {/* Accent color */}
            <label style={{ fontSize:fs(11), fontWeight:700, color:T.textFaint, textTransform:"uppercase", letterSpacing:1, display:"block", marginTop:10, marginBottom:6 }}>Warna Aksen</label>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
              {ACCENT_OPTIONS.map(ac=>(
                <button key={ac} onClick={()=>updateDay(editDay,"accent",ac)} style={{ width:28, height:28, borderRadius:"50%", background:ac, border:d.accent===ac?"3px solid #fff":"3px solid transparent", cursor:"pointer", boxShadow:d.accent===ac?`0 0 0 2px ${ac}`:"none" }}/>
              ))}
            </div>
          </div>
          {/* Exercise picker */}
          {!d.rest && (
            <div style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:12, padding:"14px" }}>
              <label style={{ fontSize:fs(11), fontWeight:700, color:T.textFaint, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:8 }}>Pilih Gerakan ({d.exercises.length} dipilih)</label>
              <input value={exSearch} onChange={e=>setExSearch(e.target.value)} placeholder="Cari gerakan..." style={{ width:"100%", background:T.surface2, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"8px 12px", color:T.text, fontSize:fs(12.5), fontFamily:"'Nunito',sans-serif", outline:"none", marginBottom:10 }}/>
              <div style={{ display:"flex", flexDirection:"column", gap:6, maxHeight:320, overflowY:"auto" }}>
                {filtered.map(ex=>{
                  const sel = d.exercises.includes(ex);
                  const info = EXLIB[ex];
                  return (
                    <button key={ex} onClick={()=>toggleExercise(editDay,ex)} style={{ display:"flex", alignItems:"center", gap:10, background:sel?d.accent+"18":T.surface2, border:`1.5px solid ${sel?d.accent+"70":T.border}`, borderRadius:9, padding:"10px 12px", cursor:"pointer", textAlign:"left", transition:"all 0.2s" }}>
                      <div style={{ width:20, height:20, borderRadius:5, border:`2px solid ${sel?d.accent:T.borderStrong}`, background:sel?d.accent:"transparent", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        {sel && <span style={{ color:"#fff", fontSize:11 }}>✓</span>}
                      </div>
                      <div style={{ flex:1 }}>
                        <p style={{ fontWeight:700, fontSize:fs(12.5), color:T.text }}>{ex}</p>
                        {info && <div style={{ display:"flex", gap:3, flexWrap:"wrap", marginTop:2 }}>{info.muscles.map(m=><MuscleTag key={m} muscle={m}/>)}</div>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ position:"fixed", inset:0, background:T.bg, overflowY:"auto", zIndex:200, maxWidth:500, margin:"0 auto" }}>
      <div style={{ padding:"16px 16px 40px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
          <button onClick={onCancel} style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:9, padding:"7px 12px", cursor:"pointer", color:T.text, fontSize:fs(13), fontWeight:700 }}>✕ Batal</button>
          <h2 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:fs(18), color:T.text }}>Program Baru</h2>
        </div>
        {/* Program info */}
        <div style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:12, padding:"14px", marginBottom:12 }}>
          <label style={{ fontSize:fs(11), fontWeight:700, color:T.textFaint, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:6 }}>Nama Program</label>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="mis: Program Intermediate" style={{ width:"100%", background:T.surface2, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"9px 12px", color:T.text, fontSize:fs(13), fontFamily:"'Nunito',sans-serif", outline:"none", marginBottom:10 }}/>
          <label style={{ fontSize:fs(11), fontWeight:700, color:T.textFaint, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:6 }}>Deskripsi (opsional)</label>
          <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="mis: 5 hari/minggu, fokus hipertrofi" style={{ width:"100%", background:T.surface2, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"9px 12px", color:T.text, fontSize:fs(13), fontFamily:"'Nunito',sans-serif", outline:"none", marginBottom:10 }}/>
          <label style={{ fontSize:fs(11), fontWeight:700, color:T.textFaint, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:6 }}>Warna Program</label>
          <div style={{ display:"flex", gap:6 }}>
            {ACCENT_OPTIONS.map(c=>(
              <button key={c} onClick={()=>setColor(c)} style={{ width:28, height:28, borderRadius:"50%", background:c, border:color===c?"3px solid #fff":"3px solid transparent", cursor:"pointer", boxShadow:color===c?`0 0 0 2px ${c}`:"none" }}/>
            ))}
          </div>
        </div>
        {/* Day list */}
        <p style={{ fontSize:fs(11), fontWeight:700, color:T.textFaint, textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>Atur Setiap Hari</p>
        <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
          {days.map((d,i)=>(
            <div key={d.id} style={{ display:"flex", alignItems:"center", gap:10, background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:11, padding:"11px 14px" }}>
              <div style={{ width:10, height:10, borderRadius:"50%", background:d.rest?"#888":d.accent, flexShrink:0 }}/>
              <div style={{ flex:1 }}>
                <p style={{ fontWeight:700, fontSize:fs(13), color:T.text }}>{d.label} — {d.focus}</p>
                <p style={{ fontSize:fs(11), color:T.textMuted, marginTop:1 }}>{d.rest ? "Rest Day" : `${d.exercises.length} gerakan`}</p>
              </div>
              <button onClick={()=>setEditDay(i)} style={{ background:T.surface2, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"6px 12px", cursor:"pointer", color:T.textMuted, fontSize:fs(12), fontWeight:700 }}>Edit</button>
            </div>
          ))}
        </div>
        <button onClick={handleSave} style={{ width:"100%", background:"#8B44CC", color:"#fff", border:"none", borderRadius:12, padding:"15px", fontSize:fs(15), fontWeight:800, cursor:"pointer" }}>
          💾 Simpan Program
        </button>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function WorkoutApp() {
  const todayId = getTodayId();
  const [programs, setPrograms] = useState(DEFAULT_PROGRAMS);
  const [activeProgId, setActiveProgId] = useState("scoliosis-beginner");
  const [store, setStore] = useState(loadStore());
  const [theme, setTheme] = useState("dim");
  const [fontIdx, setFontIdx] = useState(1);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTheme, setShowTheme] = useState(false);
  const [showPrograms, setShowPrograms] = useState(false);
  const [showBuilder, setShowBuilder] = useState(false);

  const T = THEMES[theme];
  const fs = b => b * FONT_SIZES[fontIdx].s;

  const activeProg = programs.find(p=>p.id===activeProgId) || programs[0];
  const days = activeProg.days;
  const todayIdx = days.findIndex(d=>d.id===todayId);
  const [activeDayIdx, setActiveDayIdx] = useState(Math.max(0, todayIdx));

  const current = days[activeDayIdx] || days[0];

  function getWeekKey() {
    const now = new Date();
    const ws = new Date(now); ws.setDate(now.getDate()-now.getDay());
    return getDateKey(ws);
  }
  function getActiveDateKey() { return `${getWeekKey()}_${activeProgId}_${current.id}`; }
  function getDataForKey(k) { return store[k] || { completed:[], dayDone:false }; }

  const activeDateKey = getActiveDateKey();
  const dayData = getDataForKey(activeDateKey);
  const totalEx = current.exercises.length;
  const completedCount = dayData.completed.length;
  const progress = totalEx > 0 ? completedCount/totalEx : 0;

  function toggleExercise(name) {
    const data = { ...getDataForKey(activeDateKey) };
    const has = data.completed.includes(name);
    data.completed = has ? data.completed.filter(n=>n!==name) : [...data.completed, name];
    data.dayDone = data.completed.length === totalEx && totalEx > 0;
    const ns = { ...store, [activeDateKey]: data };
    setStore(ns); saveStore(ns);
  }

  function markRestDone() {
    const data = { ...getDataForKey(activeDateKey), dayDone:true, completed:["rest"] };
    const ns = { ...store, [activeDateKey]: data };
    setStore(ns); saveStore(ns);
  }

  function buildCalendarStore() {
    const cal = {};
    const now = new Date();
    for(let i=-60;i<=7;i++){
      const d = new Date(now); d.setDate(now.getDate()+i);
      const ws = new Date(d); ws.setDate(d.getDate()-d.getDay());
      const wk = getDateKey(ws);
      const dayId = getDayId(d);
      const k = `${wk}_${activeProgId}_${dayId}`;
      if(store[k]) cal[getDateKey(d)] = store[k];
    }
    return cal;
  }

  function addProgram(prog) { setPrograms(ps=>[...ps, prog]); setActiveProgId(prog.id); setShowBuilder(false); }
  function deleteProgram(id) { setPrograms(ps=>ps.filter(p=>p.id!==id)); if(activeProgId===id) setActiveProgId("scoliosis-beginner"); }

  return (
    <div style={{ height:"100vh", background:T.bg, fontFamily:"'Nunito',sans-serif", width:"100%", maxWidth:500, margin:"0 auto", transition:"background 0.25s, color 0.25s", display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        button { font-family:inherit; }
        input { font-family:inherit; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp 0.28s ease forwards; }
        ::-webkit-scrollbar{width:3px;height:3px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:${T.border};border-radius:4px}
      `}</style>

      {/* ── HEADER ── */}
      <div style={{ background:T.headerBg, padding:"14px 14px 0", borderBottom:`1px solid ${T.border}`, boxShadow:`0 1px 8px rgba(0,0,0,0.15)`, position:"sticky", top:0, zIndex:10 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
          <div>
            <button onClick={()=>setShowPrograms(true)} style={{ background:"none", border:"none", cursor:"pointer", textAlign:"left", padding:0 }}>
              <p style={{ fontSize:fs(10), fontWeight:700, letterSpacing:2, color:T.textFaint, textTransform:"uppercase", marginBottom:2 }}>Program Aktif ↓</p>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <div style={{ width:9, height:9, borderRadius:"50%", background:activeProg.color }}/>
                <h1 style={{ fontFamily:"'Nunito',sans-serif", fontSize:fs(20), fontWeight:900, color:T.text, lineHeight:1.1 }}>{activeProg.name}</h1>
              </div>
            </button>
          </div>
          {/* Controls */}
          <div style={{ display:"flex", gap:5, alignItems:"center" }}>
            {/* Font */}
            <div style={{ display:"flex", border:`1.5px solid ${T.border}`, borderRadius:8, overflow:"hidden" }}>
              {FONT_SIZES.map((_,i)=>(
                <button key={i} onClick={()=>setFontIdx(i)} style={{ background:fontIdx===i?T.borderStrong:"transparent", border:"none", cursor:"pointer", color:fontIdx===i?T.text:T.textFaint, fontSize:8+i*2.5, fontWeight:900, padding:"5px 7px", lineHeight:1, transition:"all 0.2s" }}>A</button>
              ))}
            </div>
            <button onClick={()=>setShowTheme(true)} style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"6px 8px", cursor:"pointer", fontSize:14, lineHeight:1 }}>{THEMES[theme].icon}</button>
            <button onClick={()=>setShowCalendar(true)} style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:8, padding:"6px 8px", cursor:"pointer", fontSize:14, lineHeight:1 }}>📅</button>
          </div>
        </div>
        {/* Day tabs */}
        <div style={{ display:"flex", overflowX:"auto", marginBottom:-1, gap:0 }}>
          {days.map((d,i)=>{
            const isActive = activeDayIdx===i;
            const isToday = d.id===todayId;
            return (
              <button key={i} onClick={()=>setActiveDayIdx(i)} style={{ padding:"9px 10px", background:"none", border:"none", borderBottom:isActive?`2.5px solid ${d.accent}`:"2.5px solid transparent", color:isActive?d.accent:isToday?T.text:T.textFaint, fontWeight:isActive?800:isToday?600:400, fontSize:fs(12), cursor:"pointer", whiteSpace:"nowrap", transition:"all 0.2s", position:"relative" }}>
                {d.label}
                {isToday && <span style={{ position:"absolute", top:5, right:2, width:5, height:5, borderRadius:"50%", background:d.accent }}/>}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="fade-up" key={`${activeProgId}-${activeDayIdx}`} style={{ padding:"16px 14px 44px", flex:1, overflowY:"auto" }}>

        {/* Day card */}
        <div style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:14, padding:"14px 15px", marginBottom:12 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
            <div>
              <span style={{ fontSize:fs(10), fontWeight:700, letterSpacing:1.5, color:current.accent, textTransform:"uppercase" }}>{current.tag || (current.rest ? "Rest Day" : "Workout")}</span>
              <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:fs(21), fontWeight:900, color:T.text, lineHeight:1.2, marginTop:2 }}>{current.focus}</h2>
            </div>
            {!current.rest && totalEx>0 && (
              <div style={{ textAlign:"right" }}>
                <p style={{ fontSize:fs(20), fontWeight:800, color:current.accent }}>{completedCount}/{totalEx}</p>
                <p style={{ fontSize:fs(10), color:T.textMuted, fontWeight:600 }}>selesai</p>
              </div>
            )}
          </div>
          {!current.rest && totalEx>0 && (
            <div style={{ marginTop:10, height:5, background:T.progressTrack, borderRadius:10, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${progress*100}%`, background:current.accent, borderRadius:10, transition:"width 0.4s ease" }}/>
            </div>
          )}
          {dayData.dayDone && !current.rest && (
            <div style={{ marginTop:10, background:current.accent, color:"#fff", borderRadius:8, padding:"7px 12px", fontSize:fs(12), fontWeight:700, textAlign:"center" }}>🎉 Workout hari ini selesai! Mantap!</div>
          )}
        </div>

        {/* Warning */}
        {current.warning && (
          <div style={{ background:T.warnBg, border:`1.5px solid ${T.warnBorder}`, borderRadius:10, padding:"10px 13px", fontSize:fs(12), color:T.warnText, lineHeight:1.65, marginBottom:12 }}>
            ⚠️ {current.warning}
          </div>
        )}

        {/* Rest or Exercises */}
        {current.rest ? (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {(current.restActivities||[]).map((a,i)=>(
              <div key={i} style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:11, padding:"13px 14px", display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:fs(20) }}>{i===0?"🧘":"🚶"}</span>
                <p style={{ fontSize:fs(13), color:T.textMuted, lineHeight:1.6 }}>{a}</p>
              </div>
            ))}
            {!dayData.dayDone ? (
              <button onClick={markRestDone} style={{ marginTop:4, background:current.accent, color:"#fff", border:"none", borderRadius:11, padding:"13px", fontSize:fs(13), fontWeight:700, cursor:"pointer" }}>✓ Tandai Rest Day Selesai</button>
            ) : (
              <div style={{ marginTop:4, background:T.restDone, borderRadius:11, padding:"13px", textAlign:"center", fontSize:fs(13), fontWeight:700, color:"#7B8AB8" }}>✓ Rest Day — Istirahat yang baik! 💪</div>
            )}
          </div>
        ) : current.exercises.length === 0 ? (
          <div style={{ background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:12, padding:"24px", textAlign:"center" }}>
            <p style={{ fontSize:fs(24), marginBottom:8 }}>🏋️</p>
            <p style={{ fontSize:fs(13), color:T.textMuted }}>Belum ada gerakan di hari ini.</p>
            <p style={{ fontSize:fs(12), color:T.textFaint, marginTop:4 }}>Edit program untuk menambahkan gerakan.</p>
          </div>
        ) : (
          <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
            {current.exercises.map(name=>{
              const sr = DEFAULT_SETS_REPS[name];
              return (
                <ExerciseCard key={name} name={name} checked={dayData.completed.includes(name)} onToggle={toggleExercise} accent={current.accent} T={T} fs={fs} sr={sr}/>
              );
            })}
          </div>
        )}

        {/* Scoliosis reminder */}
        <div style={{ marginTop:18, background:T.surface, border:`1.5px solid ${T.border}`, borderRadius:12, padding:"12px 14px" }}>
          <p style={{ fontSize:fs(10), fontWeight:700, letterSpacing:1.5, color:T.textFaint, textTransform:"uppercase", marginBottom:8 }}>Reminder Skoliosis</p>
          {[{i:"⚖️",t:"Selalu gunakan kedua tangan bersamaan (simetris)"},{i:"🚫",t:"Hindari twisting/rotasi tulang belakang"},{i:"⚡",t:"Mulai beban ringan 1–3 kg, prioritaskan teknik"}].map((r,i)=>(
            <div key={i} style={{ display:"flex", gap:8, alignItems:"flex-start", marginBottom:i<2?6:0 }}>
              <span style={{ fontSize:fs(13) }}>{r.i}</span>
              <p style={{ fontSize:fs(12), color:T.textMuted, lineHeight:1.6 }}>{r.t}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── MODALS ── */}
      {showCalendar && <CalendarView store={buildCalendarStore()} onClose={()=>setShowCalendar(false)} T={T} fs={fs}/>}
      {showTheme && <ThemePicker theme={theme} setTheme={setTheme} T={T} fs={fs} onClose={()=>setShowTheme(false)}/>}
      {showPrograms && !showBuilder && (
        <ProgramManager programs={programs} activeProgId={activeProgId} onSelect={setActiveProgId} onAdd={()=>{ setShowPrograms(false); setShowBuilder(true); }} onDelete={deleteProgram} T={T} fs={fs} onClose={()=>setShowPrograms(false)}/>
      )}
      {showBuilder && <ProgramBuilder onSave={addProgram} onCancel={()=>setShowBuilder(false)} T={T} fs={fs}/>}
    </div>
  );
}
