import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Home, HeartPulse, BookOpen, CheckCircle, ShieldCheck, Settings, 
  Sparkles, Moon, Sun, Camera, Trash2, ShieldAlert, MapPin, 
  Plus, LogOut, Save, RotateCcw, Trophy, Lock, Unlock, 
  RefreshCw, User, Key, Link as LinkIcon, Timer, GripVertical, AlertTriangle,
  Smile, Wind, Download, ChevronUp
} from 'lucide-react';

// --- DATA ASSETS ---
const SURAHS_LIST = ["Al-Fatihah", "Al-Baqarah", "Ali 'Imran", "An-Nisa'", "Al-Ma'idah", "Al-An'am", "Al-A'raf", "An-Anfal", "At-Tawbah", "Yunus", "Hud", "Yusuf", "Ar-Ra'd", "Ibrahim", "Al-Hijr", "An-Nahl", "Al-Isra'", "Al-Kahf", "Maryam", "Ta-Ha", "Al-Anbiya'", "Al-Hajj", "Al-Mu'minun", "An-Nur", "Al-Furqan", "Ash-Shu'ara'", "An-Naml", "Al-Qasas", "Al-'Ankabut", "Ar-Rum", "Luqman", "As-Sajdah", "Al-Ahzab", "Saba'", "Fatir", "Ya-Sin", "As-Saffat", "Sad", "Az-Zumar", "Ghafir", "Fussilat", "Ash-Shura", "Az-Zukhruf", "Ad-Dukhan", "Al-Jathiyah", "Al-Ahqaf", "Muhammad", "Al-Fath", "Al-Hujurat", "Qaf", "Adh-Dhariyat", "At-Tur", "An-Najm", "Al-Qamar", "Ar-Rahman", "Al-Waqi'ah", "Al-Hadid", "Al-Mujadilah", "Al-Hashr", "Al-Mumtahanah", "As-Saff", "Al-Jumu'ah", "Al-Munafiqun", "At-Taghabun", "At-Talaq", "At-Tahrim", "Al-Mulk", "Al-Qalam", "Al-Haqqah", "Al-Ma'arij", "Nuh", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir", "Al-Qiyamah", "Al-Insan", "Al-Mursalat", "An-Naba'", "An-Nazi'at", "'Abasa", "At-Takwir", "Al-Infitar", "Al-Mutaffifin", "Al-Inshiqaq", "Al-Buruj", "At-Tariq", "Al-A'la", "Al-Ghashiyah", "Al-Fajr", "Al-Balad", "Ash-Shams", "Al-Layl", "Ad-Duha", "Ash-Sharh", "At-Tin", "Al-'Alaq", "Al-Qadr", "Al-Bayyinah", "Az-Zalzalah", "Al-'Adiyat", "Al-Qari'ah", "At-Takathur", "Al-'Asr", "Al-Humazah", "Al-Fil", "Quraysh", "Al-Ma'un", "Al-Kawthar", "Al-Kafirun", "An-Nasr", "Al-Masad", "Al-Ikhlas", "Al-Falaq", "An-Nas"];

const WISDOM_PILLS_200 = [
  "Mintalah pertolongan kepada Allah dengan sabar dan sholat.",
  "Dan Allah Maha Mengetahui apa yang ada dalam hatimu.",
  "Janganlah kamu berputus asa dari rahmat Allah.",
  "Sesungguhnya Allah mencintai orang-orang yang bertawakal.",
  "Rahmat-Ku meliputi segala sesuatu.",
  "Hati yang tenang adalah kunci kebahagiaan sejati."
];

const RECOVERY_ADVICES_200 = [
    "Allah melihatmu, Kak. Jangan biarkan Dia melihatmu bermaksiat di balik pintu yang terkunci.",
    "Satu klik salah bisa menghancurkan benteng pertahanan yang sudah kamu bangun berhari-hari.",
    "Ingat wajah Ibu dan Ayah. Maukah kamu mengecewakan harapan dan doa mereka demi kesenangan semu?",
    "Layar HP-mu akan menjadi saksi di hari kiamat. Pastikan ia bersaksi tentang kebaikanmu.",
    "Pikirkan maut. Bagaimana jika malaikat maut datang saat layar itu masih menyala?",
    "Kebahagiaan maksiat itu palsu, ia hanya meninggalkan rasa hampa dan sedih di hatimu.",
    "Hati yang bersih akan merasakan nikmatnya sujud yang lama. Menanglah hari ini!"
];

// --- SUB-COMPONENTS ---
const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel, isDarkMode }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/20 backdrop-blur-md animate-in fade-in">
            <div className={`w-full max-w-sm rounded-[3rem] p-10 shadow-2xl border ${isDarkMode ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-white/60 text-slate-900'}`}>
                <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <AlertTriangle className="text-rose-400" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-3 tracking-tight">{title}</h3>
                <p className="text-sm text-slate-500 mb-10 leading-relaxed">{message}</p>
                <div className="flex flex-col gap-3">
                    <button onClick={onConfirm} className="py-5 rounded-[1.5rem] bg-slate-900 text-white font-bold shadow-xl active:scale-95 transition-transform">Ya, Saya Yakin</button>
                    <button onClick={onCancel} className="py-4 text-slate-400 font-medium hover:text-slate-600">Nanti Saja</button>
                </div>
            </div>
        </div>
    );
};

const TodoItem = ({ t, onToggle, onDelete, isDarkMode, index, onDragStart, onDragOver, onDragEnd, isDragging }) => (
    <div 
        draggable 
        onDragStart={(e) => onDragStart(e, index)}
        onDragOver={(e) => onDragOver(e, index)}
        onDragEnd={onDragEnd}
        className={`group relative mb-4 rounded-[2rem] transition-all duration-300 border flex items-center gap-4 p-5 cursor-pointer 
            ${isDragging ? 'opacity-30 scale-95 border-teal-500 dashed' : ''}
            ${t.done ? 'bg-teal-500/10 border-teal-200 opacity-60' : (isDarkMode ? 'bg-slate-800 border-white/5' : 'bg-white/80 border-white shadow-sm hover:shadow-md')}
            hover:scale-[1.01]`}
    >
        <div className="text-slate-300 cursor-grab active:cursor-grabbing hover:text-teal-500 p-1"><GripVertical size={20} /></div>
        <div className="flex-1 flex items-center gap-4" onClick={() => onToggle(t.id)}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all shrink-0 
                ${t.done ? 'bg-teal-600 border-teal-600 text-white shadow-lg' : (isDarkMode ? 'border-slate-600' : 'border-slate-200 bg-slate-50/50')}`}>
                {t.done && <CheckCircle size={24} />}
            </div>
            <span className={`font-semibold text-base tracking-tight text-left flex-1 ${t.done ? 'line-through opacity-40 text-slate-400' : (isDarkMode ? 'text-white' : 'text-slate-700')}`}>{t.text}</span>
        </div>
        <button className="p-3 text-slate-300 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.stopPropagation(); onDelete(t.id); }}><Trash2 size={18} /></button>
    </div>
);

const DigitalClock = ({ time }) => <span className="tabular-nums font-bold tracking-tighter text-3xl">{time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>;

// --- MAIN APP ---
export default function App() {
    const STORAGE_KEY = "temanqu_v42_final_secured";
    
    // Auth & Basic State
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginInputUser, setLoginInputUser] = useState("");
    const [loginInputPass, setLoginInputPass] = useState("");
    const [loginError, setLoginError] = useState("");
    const [currentUserIdx, setCurrentUserIdx] = useState(0);
    const [activeTab, setActiveTab] = useState('home');
    const [isDarkMode, setIsDarkMode] = useState(false);
    
    // Bottom Nav Visibility State
    const [showNav, setShowNav] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    const [accounts, setAccounts] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        try { return saved ? JSON.parse(saved) : [{ username: 'admin', password: '123', displayName: 'Hamba Allah', city: 'Jakarta', todos: [], recovery: [], gasUrl: "" }]; } 
        catch { return [{ username: 'admin', password: '123', displayName: 'Hamba Allah', city: 'Jakarta', todos: [], recovery: [], gasUrl: "" }]; }
    });

    const [profileForm, setProfileForm] = useState({ displayName: '', city: '', gasUrl: '', username: '', password: '' });
    const [prayerTimes, setPrayerTimes] = useState(null);
    const [hijriDate, setHijriDate] = useState("");
    const [locationInfo, setLocationInfo] = useState("Jakarta");
    const [currentTime, setCurrentTime] = useState(new Date());
    const [isLoading, setIsLoading] = useState(false);
    const [healingResult, setHealingResult] = useState("");
    const [journalResult, setJournalResult] = useState("");
    const [journalInput, setJournalInput] = useState({ surah: '', ayat: '' });
    const [surahSearch, setSurahSearch] = useState("");
    const [wisdomPill, setWisdomPill] = useState("");
    const [curhatInput, setCurhatInput] = useState("");
    const [isProfileLocked, setIsProfileLocked] = useState(true);
    const [saveStatus, setSaveStatus] = useState("");

    const [confirmDeleteData, setConfirmDeleteData] = useState({ isOpen: false, id: null, type: null, title: '', message: '' });
    const [draggedIndex, setDraggedIndex] = useState(null);

    const healingRef = useRef(null);
    const journalRef = useRef(null);

    const user = accounts[currentUserIdx] || {};

    // --- Load html2canvas ---
    useEffect(() => {
        if (!window.html2canvas) {
            const script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
            script.async = true;
            document.body.appendChild(script);
        }
    }, []);

    // --- Scroll Handler for Nav ---
    useEffect(() => {
        const controlNavbar = () => {
            const currentY = window.scrollY;
            const windowHeight = window.innerHeight;
            const docHeight = document.documentElement.scrollHeight;
            
            // Tampilkan nav jika scroll ke atas, atau jika di paling bawah halaman, atau jika baru scroll sedikit
            if (currentY < lastScrollY || currentY + windowHeight >= docHeight - 20 || currentY < 50) {
                setShowNav(true);
            } else {
                // Sembunyikan jika scroll ke bawah dan sudah melewati ambang batas tertentu
                setShowNav(false);
            }
            setLastScrollY(currentY);
        };

        window.addEventListener('scroll', controlNavbar);
        return () => window.removeEventListener('scroll', controlNavbar);
    }, [lastScrollY]);

    useEffect(() => {
        const session = localStorage.getItem('temanqu_session');
        const savedIdx = localStorage.getItem('temanqu_active_idx');
        if(session === 'true' && savedIdx !== null) {
            setIsLoggedIn(true);
            setCurrentUserIdx(parseInt(savedIdx));
        }
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (user && isLoggedIn) {
            setProfileForm({ displayName: user.displayName || '', city: user.city || '', gasUrl: user.gasUrl || '', username: user.username || '', password: user.password || '' });
            if(!prayerTimes) fetchPrayerByCity(user.city || 'Jakarta');
        }
    }, [currentUserIdx, isLoggedIn, user]);

    useEffect(() => { document.documentElement.classList.toggle('dark', isDarkMode); }, [isDarkMode]);

    const recoveryAdviceIndex = useMemo(() => {
        const totalMinutes = Math.floor(currentTime.getTime() / (1 * 60 * 1000));
        return totalMinutes % RECOVERY_ADVICES_200.length;
    }, [currentTime]);

    // --- HELPER FUNCTIONS ---
    const formatRecoveryTime = (start) => {
        const diff = currentTime - start;
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        return { d, h, m, s, full: `${d} Hari, ${h}j : ${m}m : ${s}s` };
    };

    const fetchPrayerByCity = (city) => {
        setLocationInfo(city);
        fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=Indonesia&method=11`)
        .then(r => r.json()).then(d => { if(d?.data) { setPrayerTimes(d.data.timings); setHijriDate(`${d.data.date.hijri.day} ${d.data.date.hijri.month.en} ${d.data.date.hijri.year} H`); } });
    };

    const fetchPrayerByGPS = () => {
        setLocationInfo("Mencari GPS...");
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                const { latitude, longitude } = pos.coords;
                fetch(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=11`)
                .then(r => r.json()).then(d => {
                    if(d?.data) {
                        setPrayerTimes(d.data.timings); setHijriDate(`${d.data.date.hijri.day} ${d.data.date.hijri.month.en} ${d.data.date.hijri.year} H`);
                        setLocationInfo(`${latitude.toFixed(2)}, ${longitude.toFixed(2)}`);
                    }
                });
            }, () => fetchPrayerByCity(user.city || "Jakarta"));
        }
    };

    const popWisdom = () => setWisdomPill(WISDOM_PILLS_200[Math.floor(Math.random() * WISDOM_PILLS_200.length)]);

    // --- SAVE IMAGE LOGIC ---
    const handleCapture = async (ref, fileName) => {
        if (!ref.current || !window.html2canvas) return;
        
        setIsLoading(true);
        try {
            const canvas = await window.html2canvas(ref.current, {
                backgroundColor: "#FFFBF0",
                scale: 2,
                logging: false,
                useCORS: true
            });
            
            const image = canvas.toDataURL("image/png");
            const link = document.createElement("a");
            link.href = image;
            link.download = `TemanQu-${fileName}-${Date.now()}.png`;
            link.click();
        } catch (error) {
            console.error("Gagal menyimpan gambar:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // --- LOGIC HANDLERS ---
    const callAI = async (type, data) => {
        const targetUrl = (profileForm.gasUrl || user.gasUrl || "").trim();
        const isValidUrl = targetUrl.toLowerCase().startsWith('http');

        if (!isValidUrl) {
            const simulated = `[Simulasi TemanQu]\n\nHai, sepertinya kamu belum menghubungkan AI yang asli. Masukkan Link Google Apps Script kamu di menu Profil ya agar aku bisa lebih pintar membantumu.\n\nTetap semangat hari ini! ✨`;
            type === 'journal' ? setJournalResult(simulated) : setHealingResult(simulated);
            return;
        }

        setIsLoading(true);
        if(type === 'journal') setJournalResult(""); else setHealingResult("");

        try {
            const response = await fetch(targetUrl, { method: 'POST', body: JSON.stringify({ action: 'callAI', type, data }) });
            const result = await response.json();
            const clean = result.data.replace(/[#*]/g, "").trim();
            type === 'journal' ? setJournalResult(clean) : setHealingResult(clean);
        } catch (e) {
            setHealingResult("[Koneksi Terhambat] Pastikan Link GAS benar dan di-deploy sebagai 'Anyone'.");
        } finally { setIsLoading(false); }
    };
    
    const handleLogin = (e) => {
        e.preventDefault();
        const foundIdx = accounts.findIndex(a => a.username === loginInputUser && a.password === loginInputPass);
        if (foundIdx !== -1) {
            setCurrentUserIdx(foundIdx); setIsLoggedIn(true);
            localStorage.setItem('temanqu_session', 'true');
            localStorage.setItem('temanqu_active_idx', foundIdx.toString());
            setLoginError("");
        } else { setLoginError("Oops, periksa kembali username/passwordmu."); }
    };

    const handleLogout = () => setConfirmDeleteData({ isOpen: true, id: 'logout', type: 'logout', title: 'Ingin beristirahat?', message: 'Kamu akan keluar dari sesi ini.' });

    const updateData = (newData) => {
        const updated = [...accounts];
        if (updated[currentUserIdx]) {
            updated[currentUserIdx] = { ...updated[currentUserIdx], ...newData };
            setAccounts(updated);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        }
    };

    const triggerDeleteDeed = (id) => setConfirmDeleteData({ isOpen: true, id, type: 'todo', title: 'Hapus Amalan?', message: 'Catatan ini akan dihapus permanen.' });

    const handleConfirmAction = () => {
        if (confirmDeleteData.type === 'todo') updateData({ todos: user.todos.filter(x => x.id !== confirmDeleteData.id) });
        else if (confirmDeleteData.type === 'logout') { setIsLoggedIn(false); localStorage.removeItem('temanqu_session'); }
        setConfirmDeleteData({ isOpen: false, id: null, type: null, title: '', message: '' });
    };

    const handleDragStart = (e, index) => { setDraggedIndex(index); e.dataTransfer.effectAllowed = 'move'; };
    const handleDragOver = (e, index) => {
        e.preventDefault();
        if (draggedIndex === null || draggedIndex === index) return;
        const currentTodos = [...user.todos];
        const itemToMove = currentTodos[draggedIndex];
        currentTodos.splice(draggedIndex, 1);
        currentTodos.splice(index, 0, itemToMove);
        setDraggedIndex(index);
        updateData({ todos: currentTodos });
    };

    const nextPrayerInfo = useMemo(() => {
        if (!prayerTimes) return null;
        const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
        for (let name of prayers) {
            const timeStr = prayerTimes[name];
            const [h, m] = timeStr.split(':');
            const pTime = new Date(currentTime); pTime.setHours(parseInt(h), parseInt(m), 0, 0);
            if (pTime > currentTime) return { name, time: pTime };
        }
        return { name: 'Fajr', time: new Date(currentTime.getTime() + 86400000) };
    }, [prayerTimes, currentTime]);

    const countdownString = useMemo(() => {
        if (!nextPrayerInfo) return "";
        const diff = nextPrayerInfo.time - currentTime;
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        return `${h}j ${m}m ${s}d`;
    }, [currentTime, nextPrayerInfo]);

    const activeProgress = user.todos?.length > 0 ? Math.round((user.todos.filter(t => t.done).length / user.todos.length) * 100) : 0;

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#E5ECEB] dark:bg-slate-900 p-6">
                <div className="w-full max-w-sm bg-white/70 backdrop-blur-2xl border border-white/40 p-10 rounded-[3.5rem] shadow-2xl text-center space-y-8 animate-in slide-up">
                    <div className="w-24 h-24 bg-teal-600 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl rotate-12 transition-transform hover:rotate-0">
                        <Sparkles className="text-white" size={48} />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-teal-800 tracking-tight mb-2">TemanQu</h1>
                        <p className="text-slate-500 font-medium tracking-tight">Sahabat Perjalanan Jiwa.</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="relative group">
                            <User className="absolute left-5 top-1/2 -translate-y-1/2 text-teal-600 group-focus-within:text-teal-800 transition-colors" size={20}/>
                            <input type="text" value={loginInputUser} onChange={e => setLoginInputUser(e.target.value)} className="w-full p-5 pl-14 bg-white/50 border border-white/60 rounded-[1.5rem] outline-none font-semibold focus:ring-4 focus:ring-teal-100 transition-all" placeholder="Username" required />
                        </div>
                        <div className="relative group">
                            <Key className="absolute left-5 top-1/2 -translate-y-1/2 text-teal-600 group-focus-within:text-teal-800 transition-colors" size={20}/>
                            <input type="password" value={loginInputPass} onChange={e => setLoginInputPass(e.target.value)} className="w-full p-5 pl-14 bg-white/50 border border-white/60 rounded-[1.5rem] outline-none font-semibold focus:ring-4 focus:ring-teal-100 transition-all" placeholder="Password" required />
                        </div>
                        {loginError && <div className="p-4 bg-rose-50 text-rose-500 rounded-2xl text-xs font-bold animate-pulse">{loginError}</div>}
                        <button type="submit" className="w-full py-5 bg-teal-700 text-white rounded-[1.5rem] font-bold uppercase tracking-widest text-sm shadow-xl active:scale-95 transition-transform">Mulai Perjalanan</button>
                    </form>
                    <div className="opacity-30 font-medium text-[10px] uppercase tracking-widest">Demo: admin / 123</div>
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen transition-all duration-700 pb-32 overflow-x-hidden font-sans ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#F0F4F3] text-slate-800'}`}>
            <ConfirmModal isOpen={confirmDeleteData.isOpen} title={confirmDeleteData.title} message={confirmDeleteData.message} onConfirm={handleConfirmAction} onCancel={() => setConfirmDeleteData({ isOpen: false, id: null, type: null, title: '', message: '' })} isDarkMode={isDarkMode} />

            <header className="px-6 py-6 max-w-xl mx-auto sticky top-4 z-50">
                <div className={`rounded-[2.5rem] p-5 flex justify-between items-center shadow-[0_10px_30px_rgba(0,0,0,0.03)] backdrop-blur-2xl border-t border-white/40 ${isDarkMode ? 'bg-slate-900/90' : 'bg-white/70'}`}>
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-teal-600 rounded-2xl flex items-center justify-center text-white rotate-6 shadow-sm"><Smile size={20} /></div>
                        <h1 className="text-2xl font-bold tracking-tighter text-teal-900 dark:text-teal-400">TemanQu</h1>
                    </div>
                    <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-3 bg-teal-600/10 dark:bg-slate-800 text-teal-700 dark:text-teal-400 rounded-2xl transition-all active:rotate-45">
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
            </header>

            <main className="max-w-xl mx-auto px-6 space-y-12 mt-12 animate-in slide-up">
                {activeTab === 'home' && (
                    <div className="space-y-10">
                        <div className="text-center px-4">
                            <h2 className="text-4xl font-bold mb-3 tracking-tighter text-slate-800 dark:text-white">Hai, {user.displayName} ✨</h2>
                            <p className="text-sm font-medium text-slate-400 uppercase tracking-[0.2em]">{currentTime.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })} • {hijriDate}</p>
                        </div>
                        
                        <div className={`p-10 rounded-[3rem] border shadow-[0_25px_60px_rgba(0,0,0,0.05)] ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white/60 border-white'}`}>
                            <div className="flex flex-col items-center mb-10 space-y-4">
                                <div className="p-4 bg-teal-600/10 dark:bg-teal-900/20 rounded-3xl text-teal-800 dark:text-teal-400 flex items-center gap-2 mb-2">
                                    <MapPin size={16}/> <span className="text-sm font-bold tracking-tight">{locationInfo}</span>
                                    <button onClick={fetchPrayerByGPS} className="p-1 hover:rotate-180 transition-transform duration-500"><RefreshCw size={14} /></button>
                                </div>
                                <DigitalClock time={currentTime} />
                                {nextPrayerInfo && (
                                    <div className="flex items-center gap-2 px-5 py-3 bg-orange-100/50 dark:bg-orange-950/20 text-orange-700 rounded-2xl text-xs font-bold">
                                        <Timer size={14}/> {countdownString} menuju {nextPrayerInfo.name === 'Fajr' ? 'Subuh' : nextPrayerInfo.name === 'Dhuhr' ? 'Dzuhur' : nextPrayerInfo.name}
                                    </div>
                                )}
                            </div>
                            <div className="grid gap-4">
                                {prayerTimes && ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'].map(p => {
                                    const isNext = nextPrayerInfo?.name === p;
                                    return (
                                        <div key={p} className={`flex justify-between items-center p-6 rounded-[2rem] border transition-all ${isNext ? 'bg-teal-600 text-white shadow-xl shadow-teal-600/20 scale-[1.05]' : 'bg-slate-100/40 dark:bg-white/5 border-transparent opacity-70'}`}>
                                            <span className="font-bold text-xs uppercase tracking-widest">{p === 'Fajr' ? 'Subuh' : p === 'Dhuhr' ? 'Dzuhur' : p}</span>
                                            <span className="font-bold text-lg">{prayerTimes[p]}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'amal' && (
                    <div className="space-y-10">
                        <div className="text-center"><h2 className="text-3xl font-bold tracking-tight">Amal Harian 🪴</h2></div>
                        <div className={`p-12 rounded-[3.5rem] border flex flex-col items-center shadow-xl ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white/60 border-white'}`}>
                            <div className="relative flex items-center justify-center mb-10">
                                <svg className="w-48 h-48 transform -rotate-90">
                                    <circle cx="96" cy="96" r="88" strokeWidth="16" fill="transparent" className="stroke-slate-200 dark:stroke-slate-800 opacity-30" />
                                    <circle cx="96" cy="96" r="88" strokeWidth="16" fill="transparent" strokeDasharray={552.9} strokeDashoffset={552.9 - (552.9 * (activeProgress / 100))} className="stroke-teal-600 transition-all duration-1000 ease-out" strokeLinecap="round" />
                                </svg>
                                <div className="absolute flex flex-col items-center text-center">
                                    <span className="text-5xl font-black text-teal-700 tracking-tighter">{activeProgress}%</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Selesai</span>
                                </div>
                            </div>
                            <div className="w-full space-y-1">
                                {user.todos?.map((t, idx) => (
                                    <TodoItem key={t.id} t={t} index={idx} isDarkMode={isDarkMode} isDragging={draggedIndex === idx} onToggle={(id) => updateData({ todos: user.todos.map(x => x.id === id ? {...x, done: !x.done} : x) })} onDelete={triggerDeleteDeed} onDragStart={handleDragStart} onDragOver={handleDragOver} onDragEnd={() => setDraggedIndex(null)} />
                                ))}
                            </div>
                            <div className="flex gap-4 mt-12 w-full">
                                <input id="addTodo" className="flex-1 p-6 bg-white/50 dark:bg-slate-800 border border-white rounded-[1.8rem] outline-none font-bold text-sm focus:ring-4 focus:ring-teal-100 transition-all dark:text-white" placeholder="Tulis amalan baru..." />
                                <button onClick={() => { const i = document.getElementById('addTodo'); if(i.value) { updateData({ todos: [...(user.todos || []), { id: Date.now(), text: i.value, done: false }] }); i.value = ""; } }} className="bg-teal-600 text-white w-20 rounded-[1.8rem] flex items-center justify-center shadow-lg active:scale-90 transition-transform"><Plus size={32}/></button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'healing' && (
                    <div className="space-y-12">
                        <div className="text-center"><h2 className="text-3xl font-bold tracking-tight">Cermin Jiwa 🕊️</h2></div>
                        <div className={`p-10 rounded-[3rem] border shadow-xl ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white/60 border-white'}`}>
                            <div className="flex items-center gap-4 mb-8 text-left">
                                <div className="w-16 h-16 bg-teal-600/10 rounded-[1.5rem] flex items-center justify-center text-teal-700 animate-pulse"><Wind size={32} /></div>
                                <div><h3 className="text-xl font-bold">Lepaskan Bebanmu</h3><p className="text-sm text-slate-400 font-medium">AI akan mendengarkan setiap ceritamu.</p></div>
                            </div>
                            <textarea className="w-full p-8 bg-white/40 dark:bg-slate-800 rounded-[2.5rem] outline-none font-medium text-base min-h-[220px] resize-none focus:ring-4 focus:ring-teal-100 transition-all dark:text-white border border-white" placeholder="Apa yang sedang kamu pikirkan?" value={curhatInput} onChange={(e) => setCurhatInput(e.target.value)} />
                            <button onClick={() => callAI('healing', curhatInput)} disabled={!curhatInput || isLoading} className="w-full bg-teal-900 dark:bg-teal-800 text-white py-6 rounded-[1.8rem] font-bold uppercase tracking-widest mt-6 shadow-xl active:scale-95 disabled:opacity-50 transition-all">Bimbing Saya, TemanQu AI</button>
                        </div>
                        {healingResult && (
                            <div ref={healingRef} className="p-12 rounded-[4rem] bg-[#FFFBF0] text-black shadow-2xl border-4 border-white animate-in zoom-in text-center">
                                <div className="flex justify-between items-center mb-8 border-b-2 border-orange-100 pb-5 opacity-40 text-left">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Wasiat Penenang</span>
                                    <Smile size={18} className="text-orange-400" />
                                </div>
                                <div className="prose prose-slate max-w-none"><p className="text-2xl leading-relaxed italic text-black" style={{ fontFamily: "'Patrick Hand', cursive" }}>{healingResult}</p></div>
                                <button onClick={() => handleCapture(healingRef, 'Wasiat')} className="w-full py-4 bg-slate-900 text-white rounded-[1.5rem] font-bold uppercase tracking-widest text-xs mt-10 flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg"><Camera size={18}/> Simpan Hasil</button>
                            </div>
                        )}
                        <div className="text-center">
                            <button onClick={popWisdom} className="px-10 py-5 bg-teal-600/10 text-teal-800 rounded-full font-bold text-xs uppercase flex items-center gap-3 mx-auto shadow-sm active:scale-90 transition-all"><RotateCcw size={18}/> Kapsul Hikmah Acak</button>
                            {wisdomPill && <div className="p-10 bg-[#FFFBF0] border border-orange-100 rounded-[3rem] mt-8 italic text-2xl shadow-sm animate-in slide-up text-center text-black" style={{ fontFamily: "'Patrick Hand', cursive" }}>"{wisdomPill}"</div>}
                        </div>
                    </div>
                )}

                {activeTab === 'recovery' && (
                  <div className="space-y-10">
                    <div className="text-center"><h2 className="text-3xl font-bold tracking-tight">Bebas & Bertumbuh 🌱</h2></div>
                    <div className="p-12 rounded-[3.5rem] bg-orange-100/30 border-2 border-white shadow-xl relative text-left overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10"><ShieldAlert size={120} /></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-6 opacity-40"><span className="text-[10px] font-black uppercase tracking-[0.2em]">Pengingat Pejuang</span></div>
                            <p className="text-2xl leading-relaxed italic text-slate-700" style={{ fontFamily: "'Patrick Hand', cursive" }}>"{RECOVERY_ADVICES_200[recoveryAdviceIndex]}"</p>
                        </div>
                    </div>
                    {user.recovery?.map(r => {
                        const recTime = formatRecoveryTime(r.startTime);
                        return (
                            <div key={r.id} className={`p-10 rounded-[3.5rem] border shadow-xl text-left ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white/60 border-white'}`}>
                                <div className="flex justify-between items-start mb-8">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 px-5 py-2 bg-yellow-100 text-yellow-800 rounded-full w-fit font-bold text-xs"><Trophy size={18} /> {Math.floor((currentTime - r.startTime) / 86400000)} Poin Kemenangan</div>
                                        <div>
                                          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Bebas {r.name} selama:</h4>
                                          <div className="text-4xl font-black text-slate-800 dark:text-white tracking-tighter tabular-nums">{recTime.full}</div>
                                        </div>
                                    </div>
                                    <button onClick={() => updateData({ recovery: user.recovery.filter(x => x.id !== r.id) })} className="p-4 bg-rose-100/50 text-rose-400 rounded-2xl transition-all hover:text-rose-600"><Trash2 size={20}/></button>
                                </div>
                                <div className="grid grid-cols-2 gap-4 mt-10">
                                    <button onClick={() => callAI('healing', `Minta bimbingan agar tetap bebas dari ${r.name}`)} className="py-5 bg-teal-600/10 text-teal-800 rounded-3xl font-bold text-xs uppercase active:scale-95 transition-all">Bimbingan AI</button>
                                    <button onClick={() => updateData({ recovery: user.recovery.map(x => x.id === r.id ? {...x, startTime: Date.now()} : x) })} className="py-5 bg-teal-900 dark:bg-teal-800 text-white rounded-3xl font-bold text-xs uppercase active:scale-95 transition-all">Ulangi</button>
                                </div>
                            </div>
                        );
                    })}
                    <div className="flex gap-4">
                        <input id="addRec" className="flex-1 p-6 bg-white/60 border border-white rounded-[2rem] outline-none font-bold text-center shadow-sm" placeholder="Target barumu?" />
                        <button onClick={() => { const i = document.getElementById('addRec'); if(i.value) { updateData({ recovery: [...(user.recovery || []), { id: Date.now(), name: i.value, startTime: Date.now() }] }); i.value = ""; } }} className="bg-teal-700 text-white w-20 rounded-[2rem] flex items-center justify-center shadow-xl"><Plus size={32}/></button>
                    </div>
                  </div>
                )}

                {activeTab === 'journal' && (
                    <div className="space-y-10">
                        <div className="text-center"><h2 className="text-3xl font-bold tracking-tight">Jurnal Tadabbur 📔</h2></div>
                        <div className={`p-8 rounded-[3rem] border shadow-xl flex gap-4 ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white/60 border-white'}`}>
                            <input type="number" placeholder="No" className="w-24 p-5 bg-white/40 dark:bg-slate-800 rounded-[1.5rem] outline-none font-black text-center text-xl dark:text-white border border-white/50" value={journalInput.ayat} onChange={e => setJournalInput(p => ({...p, ayat: e.target.value}))} />
                            <div className="relative flex-1">
                                <input type="text" placeholder="Cari Surat..." className="w-full p-5 bg-white/40 dark:bg-slate-800 rounded-[1.5rem] outline-none font-bold focus:ring-4 focus:ring-teal-100 transition-all dark:text-white border border-white/50" value={surahSearch} onChange={e => setSurahSearch(e.target.value)} />
                                {surahSearch && (
                                    <div className="absolute top-full left-0 right-0 mt-4 bg-white dark:bg-slate-800 border rounded-[2rem] shadow-2xl max-h-64 overflow-y-auto z-50 p-4">
                                        {SURAHS_LIST.filter(s => s.toLowerCase().includes(surahSearch.toLowerCase())).map(s => (
                                            <button key={s} onClick={() => { setJournalInput(p => ({...p, surah: s})); setSurahSearch(""); callAI('journal', {surah: s, ayat: journalInput.ayat}); }} className="w-full text-left p-4 rounded-2xl font-bold hover:bg-teal-50 dark:hover:bg-slate-700 transition-colors dark:text-white">{s}</button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        {journalResult && (
                            <div className="animate-in fade-in slide-up">
                                <div ref={journalRef} className="p-12 rounded-[4rem] bg-[#FFFBF0] text-black shadow-2xl border-4 border-white relative overflow-hidden text-center">
                                    <div className="absolute top-0 right-0 p-8 opacity-5 rotate-12"><BookOpen size={160} /></div>
                                    <div className="flex items-center gap-2 mb-10 border-b border-orange-100 pb-5 opacity-40 text-left">
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Hikmah Hari Ini</span>
                                        <Sparkles size={14} className="text-orange-400" />
                                    </div>
                                    <div className="prose max-w-none">
                                        <p className="text-2xl leading-relaxed italic text-black" style={{ fontFamily: "'Patrick Hand', cursive" }}>{journalResult}</p>
                                    </div>
                                    <div className="mt-10 pt-6 border-t border-orange-50 opacity-20 text-[8px] font-bold uppercase tracking-widest text-orange-800">TemanQu • Tadabbur Digital</div>
                                </div>
                                <button 
                                    onClick={() => handleCapture(journalRef, 'Tadabbur')} 
                                    className="w-full py-5 bg-teal-900 text-white rounded-[1.8rem] font-bold uppercase tracking-widest text-xs mt-8 flex items-center justify-center gap-3 active:scale-95 transition-all shadow-2xl"
                                >
                                    <Download size={20}/> Simpan Lembaran ke Galeri
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'profil' && (
                    <div className="space-y-10">
                        <div className="text-center"><h2 className="text-3xl font-bold tracking-tight">Pengaturan ⚙️</h2></div>
                        <div className={`p-12 rounded-[4rem] border shadow-xl relative ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white/60 border-white'}`}>
                            <div className="absolute top-8 right-10"><div className={`flex items-center gap-2 px-3 py-1 rounded-full text-[8px] font-black uppercase ${isProfileLocked ? 'bg-rose-100 text-rose-600' : 'bg-teal-100 text-teal-700'}`}>{isProfileLocked ? 'Terkunci' : 'Terbuka'}</div></div>
                            <div className="space-y-8 text-left">
                                <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Nama Kamu</label><input type="text" value={profileForm.displayName} onChange={e => setProfileForm({...profileForm, displayName: e.target.value})} className="w-full p-6 bg-white/40 dark:bg-slate-800 rounded-[1.8rem] outline-none font-bold text-lg dark:text-white border border-white" /></div>
                                <div className="space-y-2"><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Lokasi (Kota)</label><input type="text" value={profileForm.city} onChange={e => setProfileForm({...profileForm, city: e.target.value})} className="w-full p-6 bg-white/40 dark:bg-slate-800 rounded-[1.8rem] outline-none font-bold text-lg dark:text-white border border-white" /></div>
                                <div className="pt-10 border-t border-slate-200 space-y-4">
                                    <div className="flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest opacity-30 justify-center mb-4">{isProfileLocked ? <Lock size={14}/> : <Unlock size={14}/>} Data Sistem</div>
                                    <input type="text" disabled={isProfileLocked} value={profileForm.username} onChange={e => setProfileForm({...profileForm, username: e.target.value})} className="w-full p-5 bg-white/40 dark:bg-slate-800 rounded-[1.5rem] border border-white outline-none font-bold text-sm dark:text-white" placeholder="Username" />
                                    <input type="password" disabled={isProfileLocked} value={profileForm.password} onChange={e => setProfileForm({...profileForm, password: e.target.value})} className="w-full p-5 bg-white/40 dark:bg-slate-800 rounded-[1.5rem] border border-white outline-none font-bold text-sm dark:text-white" placeholder="Password Baru" />
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-teal-600 uppercase tracking-widest block text-center mt-4">Link Google Apps Script (Untuk AI)</label>
                                        <input type="text" disabled={isProfileLocked} value={profileForm.gasUrl} onChange={e => setProfileForm({...profileForm, gasUrl: e.target.value})} className="w-full p-5 bg-white/40 dark:bg-slate-800 rounded-[1.5rem] border border-white outline-none font-mono text-[10px] text-teal-700 text-center" placeholder="https://script.google.com/..." />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4 mt-12">
                                {isProfileLocked ? (<button onClick={() => setIsProfileLocked(false)} className="w-full py-6 bg-slate-800 dark:bg-teal-800 text-white rounded-[2rem] font-bold shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-transform"><Unlock size={20}/> Buka Gembok Profil</button>) : (<div className="grid grid-cols-2 gap-4"><button onClick={() => { setIsProfileLocked(true); setProfileForm({...user}); }} className="py-5 bg-slate-200 rounded-[1.5rem] font-bold text-slate-700">Batal</button><button onClick={() => { updateData(profileForm); setIsProfileLocked(true); setSaveStatus("Tersimpan!"); setTimeout(() => setSaveStatus(""), 2000); }} className="py-5 bg-teal-700 text-white rounded-[1.5rem] font-bold shadow-xl active:scale-95">Simpan Data</button></div>)}
                                {saveStatus && <p className="text-teal-700 text-center text-xs font-black uppercase tracking-widest">{saveStatus}</p>}
                                <button onClick={handleLogout} className="w-full py-5 text-rose-500 font-bold hover:text-rose-700 transition-colors mt-6">Keluar Sesi</button>
                            </div>
                        </div>
                    </div>
                )}

                {isLoading && (
                    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xl z-[100] flex items-center justify-center animate-in fade-in">
                        <div className="bg-white p-12 rounded-[4rem] text-center shadow-2xl space-y-6">
                            <div className="w-20 h-20 border-8 border-teal-100 border-t-teal-600 rounded-full animate-spin mx-auto"></div>
                            <p className="font-bold text-teal-800 animate-pulse tracking-tight">Sedang memproses...</p>
                        </div>
                    </div>
                )}
            </main>

            {/* Bottom Nav with Auto Hide/Show on Scroll */}
            <nav className={`fixed bottom-8 left-6 right-6 h-24 rounded-[3rem] flex items-center justify-around px-6 z-40 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-t border-white/40 transition-all duration-500 transform ${showNav ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0' } ${isDarkMode ? 'bg-slate-900/95' : 'bg-white/80'}`}>
                {[
                    { id: 'home', icon: Home, label: 'Beranda' },
                    { id: 'healing', icon: Smile, label: 'Healing' },
                    { id: 'amal', icon: CheckCircle, label: 'Amal' },
                    { id: 'recovery', icon: ShieldCheck, label: 'Bebas' },
                    { id: 'journal', icon: BookOpen, label: 'Jurnal' },
                    { id: 'profil', icon: Settings, label: 'Profil' }
                ].map(t => (
                    <button key={t.id} onClick={() => setActiveTab(t.id)} className={`flex flex-col items-center justify-center transition-all px-4 py-3 rounded-3xl ${activeTab === t.id ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30 scale-110' : 'text-slate-400'}`}>
                        <t.icon size={24} strokeWidth={activeTab === t.id ? 3 : 2} />
                        <span className={`text-[8px] font-black uppercase mt-1.5 transition-opacity ${activeTab === t.id ? 'opacity-100' : 'opacity-0 h-0'}`}>{t.label}</span>
                    </button>
                ))}
            </nav>

            {/* Floating button to show nav if it gets stuck hidden (optional fallback) */}
            {!showNav && (
                <button 
                    onClick={() => setShowNav(true)}
                    className="fixed bottom-10 right-10 w-12 h-12 bg-teal-500 text-white rounded-full shadow-2xl flex items-center justify-center animate-in fade-in zoom-in z-50 md:hidden"
                >
                    <ChevronUp size={24} />
                </button>
            )}

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=Patrick+Hand&display=swap');
                body { font-family: 'Outfit', sans-serif; }
                .prose p { margin: 0; }
            `}</style>
        </div>
    );
}