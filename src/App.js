import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Smartphone,
  Users,
  Video,
  Calendar,
  Star,
  Menu,
  X,
  Play,
  ShieldCheck,
  Heart,
  Search,
  Filter,
  Lock,
  MessageSquare,
  Sparkles,
  BookOpen,
  Coffee,
  Zap,
  Check,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Send,
  AlertCircle,
  Award,
  Target,
  CheckCircle2,
  Flame,
  Compass,
} from 'lucide-react';

// --- COMPONENTS ---

const Button = ({
  children,
  variant = 'primary',
  className = '',
  icon: Icon,
  onClick,
  disabled,
  size = 'md',
}) => {
  const base =
    'rounded-full font-bold transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  let sizeClass = 'px-6 py-3';
  if (size === 'sm') sizeClass = 'px-4 py-2 text-sm';
  if (size === 'lg') sizeClass = 'px-8 py-4 text-lg';

  let variantClass = 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg';
  if (variant === 'secondary')
    variantClass = 'bg-stone-100 text-stone-700 hover:bg-stone-200';
  if (variant === 'outline')
    variantClass =
      'border-2 border-stone-700 text-stone-700 hover:bg-stone-700 hover:text-white';
  if (variant === 'ghost') variantClass = 'text-orange-500 hover:bg-orange-50';
  if (variant === 'success')
    variantClass = 'bg-green-500 text-white hover:bg-green-600';
  if (variant === 'danger')
    variantClass = 'bg-red-500 text-white hover:bg-red-600';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${sizeClass} ${variantClass} ${className}`}
    >
      {children}
      {Icon && <Icon size={size === 'sm' ? 14 : 18} />}
    </button>
  );
};

// Notification Toast
const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  let bgColor = 'bg-green-500';
  if (type === 'error') bgColor = 'bg-red-500';
  if (type === 'info') bgColor = 'bg-blue-500';
  if (type === 'warning') bgColor = 'bg-amber-500';

  return (
    <div
      className={`fixed bottom-6 right-6 ${bgColor} text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 z-50`}
      style={{ zIndex: 100 }}
    >
      {type === 'success' && <CheckCircle2 size={20} />}
      {type === 'error' && <AlertCircle size={20} />}
      {type === 'info' && <Bell size={20} />}
      <span className="font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 hover:bg-white/20 p-1 rounded-full"
      >
        <X size={16} />
      </button>
    </div>
  );
};

// Modal Component
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 90 }}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-stone-100 rounded-full transition-colors"
        >
          <X size={20} />
        </button>
        {title && <h2 className="text-2xl font-bold mb-6">{title}</h2>}
        {children}
      </div>
    </div>
  );
};

// Progress Bar
const ProgressBar = ({ value, max = 100, color = 'orange' }) => {
  const percentage = Math.min((value / max) * 100, 100);

  let barColor = 'bg-orange-500';
  if (color === 'green') barColor = 'bg-green-500';
  if (color === 'blue') barColor = 'bg-blue-500';
  if (color === 'purple') barColor = 'bg-purple-500';

  return (
    <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden">
      <div
        className={`${barColor} h-full rounded-full transition-all duration-500`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

// --- MAIN APP ---

export default function FamilyCenterInteractive() {
  // Navigation & View State
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Modal States
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showMoodTracker, setShowMoodTracker] = useState(false);
  const [showWorkshopModal, setShowWorkshopModal] = useState(false);
  const [showCompassModal, setShowCompassModal] = useState(false);
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  // Interactive States
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodNote, setMoodNote] = useState('');
  const [activeProblem, setActiveProblem] = useState('streit');
  const [familyGoals, setFamilyGoals] = useState([
    { id: 1, text: 'Gemeinsames Abendessen', completed: false, streak: 3 },
    { id: 2, text: 'Medienfreie Stunde', completed: true, streak: 7 },
    { id: 3, text: 'Familien-Spaziergang', completed: false, streak: 0 },
  ]);
  const [compassAnswers, setCompassAnswers] = useState({});
  const [compassStep, setCompassStep] = useState(0);

  // Community State
  const [activeRoom, setActiveRoom] = useState(0);
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'Hilfe, mein Teenager redet nicht mehr mit mir! 🤐',
      author: 'MamaVonLeo',
      role: 'Elternteil • Level 3',
      text: "Seit zwei Wochen bekomme ich nur noch 'Ja', 'Nein' oder gar keine Antwort.",
      tags: ['Pubertät', 'Kommunikation'],
      likes: 24,
      comments: 12,
      liked: false,
      colorType: 'purple',
    },
    {
      id: 2,
      title: 'Erfahrungen mit Mediennutzungsvertrag?',
      author: 'Papa_Max',
      role: 'Elternteil • Level 1',
      text: 'Wir überlegen, den Vertrag aus der App zu nutzen. Hat das funktioniert?',
      tags: ['Medien', 'Erziehung'],
      likes: 45,
      comments: 38,
      liked: false,
      colorType: 'blue',
    },
    {
      id: 3,
      title: "Buch-Tipp: 'Das gewünschteste Wunschkind...'",
      author: 'Sarah',
      role: 'Community Managerin',
      text: 'Ein Klassiker, den wir nächsten Dienstag besprechen.',
      tags: ['Lesezirkel'],
      likes: 156,
      comments: 8,
      liked: true,
      isExpert: true,
      colorType: 'orange',
    },
  ]);
  const [newPostText, setNewPostText] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');

  // Notification State
  const [toast, setToast] = useState(null);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: 'Workshop "Pubertät verstehen" beginnt in 1 Stunde',
      unread: true,
    },
    {
      id: 2,
      text: 'MamaVonLeo hat auf deinen Kommentar geantwortet',
      unread: true,
    },
    { id: 3, text: 'Neuer Experten-Beitrag im Dorf', unread: false },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // User Profile
  const [userProfile, setUserProfile] = useState({
    name: 'Familie Müller',
    level: 3,
    xp: 750,
    xpToNext: 1000,
    streakDays: 12,
  });

  // Mood History
  const [moodHistory, setMoodHistory] = useState([
    { day: 'Mo', mood: 'good' },
    { day: 'Di', mood: 'great' },
    { day: 'Mi', mood: 'okay' },
    { day: 'Do', mood: 'good' },
    { day: 'Fr', mood: null },
    { day: 'Sa', mood: null },
    { day: 'So', mood: null },
  ]);

  // Helper Functions
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowOnboarding(true);
    showToast('Willkommen zurück! 👋');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowUserMenu(false);
    showToast('Bis bald!', 'info');
  };

  const toggleGoal = (id) => {
    setFamilyGoals((goals) =>
      goals.map((g) =>
        g.id === id
          ? {
              ...g,
              completed: !g.completed,
              streak: !g.completed ? g.streak + 1 : g.streak,
            }
          : g
      )
    );
    showToast('Ziel aktualisiert! 🎯');
  };

  const submitMood = () => {
    if (selectedMood) {
      const today = new Date().getDay();
      const dayIndex = today === 0 ? 6 : today - 1;
      setMoodHistory((h) =>
        h.map((d, i) => (i === dayIndex ? { ...d, mood: selectedMood } : d))
      );
      setShowMoodTracker(false);
      setSelectedMood(null);
      setMoodNote('');
      showToast('Stimmung gespeichert! 💚');
      setUserProfile((p) => ({ ...p, xp: Math.min(p.xp + 25, p.xpToNext) }));
    }
  };

  const likePost = (id) => {
    setPosts((posts) =>
      posts.map((p) =>
        p.id === id
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p
      )
    );
  };

  const submitNewPost = () => {
    if (newPostTitle && newPostText) {
      const newPost = {
        id: Date.now(),
        title: newPostTitle,
        author: userProfile.name,
        role: `Elternteil • Level ${userProfile.level}`,
        text: newPostText,
        tags: ['Neu'],
        likes: 0,
        comments: 0,
        liked: false,
        colorType: 'teal',
      };
      setPosts([newPost, ...posts]);
      setNewPostTitle('');
      setNewPostText('');
      setShowNewPostModal(false);
      showToast('Beitrag veröffentlicht! ✨');
      setUserProfile((p) => ({ ...p, xp: Math.min(p.xp + 50, p.xpToNext) }));
    }
  };

  // Compass Questions
  const compassQuestions = [
    {
      q: 'Wie oft esst ihr gemeinsam als Familie?',
      options: ['Täglich', 'Mehrmals pro Woche', 'Selten', 'Fast nie'],
    },
    {
      q: 'Wie würdest du eure Kommunikation beschreiben?',
      options: [
        'Offen und ehrlich',
        'Gut, mit Luft nach oben',
        'Angespannt',
        'Schwierig',
      ],
    },
    {
      q: 'Wie geht ihr mit Konflikten um?',
      options: [
        'Reden wir sofort durch',
        'Brauchen etwas Abstand',
        'Vermeiden wir oft',
        'Eskalieren häufig',
      ],
    },
    {
      q: 'Wie viel Quality Time habt ihr pro Woche?',
      options: [
        'Viel (5+ Stunden)',
        'Genug (2-5 Stunden)',
        'Wenig (unter 2 Stunden)',
        'Kaum',
      ],
    },
  ];

  const communityRooms = [
    'Alle Diskussionen',
    'Eltern Lounge',
    'Teens Only',
    'Alleinerziehend',
    'Väter unter sich',
    'Schule & Lernen',
  ];

  // Helper function for mood colors
  const getMoodBg = (mood) => {
    if (mood === 'great') return 'bg-green-100';
    if (mood === 'good') return 'bg-teal-100';
    if (mood === 'okay') return 'bg-amber-100';
    if (mood === 'bad') return 'bg-red-100';
    return 'bg-stone-100';
  };

  // Helper function for post avatar colors
  const getAvatarClasses = (colorType) => {
    if (colorType === 'purple') return 'bg-purple-100 text-purple-600';
    if (colorType === 'blue') return 'bg-blue-100 text-blue-600';
    if (colorType === 'orange') return 'bg-orange-500 text-white';
    if (colorType === 'teal') return 'bg-teal-100 text-teal-600';
    return 'bg-stone-100 text-stone-600';
  };

  // --- VIEWS ---

  const HomeView = () => (
    <>
      {/* HERO */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background blobs with inline styles for colors */}
        <div
          className="absolute top-20 right-0 w-96 h-96 rounded-full blur-3xl opacity-60 -z-10 translate-x-1/3"
          style={{ backgroundColor: '#fce7e3' }}
        ></div>
        <div
          className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-50 -z-10 -translate-x-1/3"
          style={{ backgroundColor: '#dcfce7' }}
        ></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div
              className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-stone-200 text-sm font-bold shadow-sm"
              style={{ color: '#e07a5f' }}
            >
              <Sparkles size={16} />
              Neu: Der Family Compass ist da
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
              Familienleben ist{' '}
              <span style={{ color: '#e07a5f' }}>kein Solo-Projekt.</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              Die Plattform für modernes Familienwachstum. Tools für den Alltag,
              Experten auf Abruf und eine Community, die dich versteht.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {isLoggedIn ? (
                <>
                  <Button
                    icon={Compass}
                    onClick={() => setShowCompassModal(true)}
                  >
                    Family Compass starten
                  </Button>
                  <Button
                    variant="secondary"
                    icon={Heart}
                    onClick={() => setShowMoodTracker(true)}
                  >
                    Mood Check-in
                  </Button>
                </>
              ) : (
                <>
                  <Button icon={ArrowRight} onClick={handleLogin}>
                    Kostenlos starten
                  </Button>
                  <Button variant="secondary" icon={Play}>
                    Wie es funktioniert
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Interactive Dashboard Preview */}
          <div className="relative h-[550px] hidden md:block">
            {isLoggedIn ? (
              // Logged in: Show interactive mini-dashboard
              <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-6 border border-stone-100">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <p className="text-sm text-gray-500">Willkommen zurück</p>
                    <p className="font-bold text-xl">{userProfile.name}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="text-orange-500" size={20} />
                    <span className="font-bold text-orange-500">
                      {userProfile.streakDays} Tage
                    </span>
                  </div>
                </div>

                {/* XP Progress */}
                <div
                  className="p-4 rounded-2xl mb-4"
                  style={{
                    background: 'linear-gradient(to right, #fff7ed, #fef3c7)',
                  }}
                >
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">
                      Level {userProfile.level}
                    </span>
                    <span className="text-gray-500">
                      {userProfile.xp}/{userProfile.xpToNext} XP
                    </span>
                  </div>
                  <ProgressBar
                    value={userProfile.xp}
                    max={userProfile.xpToNext}
                  />
                </div>

                {/* Mood Week */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold">Stimmungs-Woche</h3>
                    <button
                      onClick={() => setShowMoodTracker(true)}
                      className="text-sm font-medium hover:underline"
                      style={{ color: '#e07a5f' }}
                    >
                      + Heute
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {moodHistory.map((d, i) => (
                      <div key={i} className="flex-1 text-center">
                        <div
                          className={`w-full aspect-square rounded-xl flex items-center justify-center text-lg mb-1 ${getMoodBg(
                            d.mood
                          )}`}
                        >
                          {d.mood === 'great'
                            ? '😊'
                            : d.mood === 'good'
                            ? '🙂'
                            : d.mood === 'okay'
                            ? '😐'
                            : d.mood === 'bad'
                            ? '😔'
                            : '·'}
                        </div>
                        <span className="text-xs text-gray-500">{d.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Family Goals */}
                <div>
                  <h3 className="font-bold mb-3">Familien-Ziele</h3>
                  <div className="space-y-2">
                    {familyGoals.map((goal) => (
                      <div
                        key={goal.id}
                        onClick={() => toggleGoal(goal.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                          goal.completed
                            ? 'bg-green-50'
                            : 'bg-stone-50 hover:bg-stone-100'
                        }`}
                      >
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                            goal.completed
                              ? 'bg-green-500 border-green-500'
                              : 'border-stone-300'
                          }`}
                        >
                          {goal.completed && (
                            <Check size={14} className="text-white" />
                          )}
                        </div>
                        <span
                          className={`flex-1 ${
                            goal.completed ? 'line-through text-gray-400' : ''
                          }`}
                        >
                          {goal.text}
                        </span>
                        {goal.streak > 0 && (
                          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full font-medium">
                            🔥 {goal.streak}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Not logged in: Show preview
              <>
                <div
                  className="absolute top-5 right-5 w-72 bg-white rounded-3xl shadow-2xl p-6 border border-stone-100 z-10"
                  style={{ transform: 'rotate(3deg)' }}
                >
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="font-bold text-lg">Nächste Workshops</h3>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold bg-orange-50"
                      style={{ color: '#e07a5f' }}
                    >
                      Live
                    </span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { title: 'Eltern-Kraft-Training', time: 'Morgen, 19:00' },
                      { title: 'Teen-Talk: Medien', time: 'Fr, 16:00' },
                    ].map((w, i) => (
                      <div
                        key={i}
                        onClick={() => setShowWorkshopModal(true)}
                        className="flex gap-3 items-center p-3 rounded-xl border border-orange-50 hover:shadow-md transition-all cursor-pointer"
                        style={{
                          background:
                            'linear-gradient(to right, #fffaf5, white)',
                        }}
                      >
                        <div
                          className="bg-white p-2.5 rounded-xl shadow-sm"
                          style={{ color: '#e07a5f' }}
                        >
                          <Video size={18} />
                        </div>
                        <div>
                          <p className="font-bold text-sm">{w.title}</p>
                          <p className="text-xs text-gray-500">{w.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="absolute bottom-0 left-5 w-56 h-[450px] bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl z-20 border-4 border-gray-800"
                  style={{ transform: 'rotate(-6deg)' }}
                >
                  <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
                    <div
                      className="p-4 pt-10 text-white"
                      style={{
                        background:
                          'linear-gradient(to right, #e07a5f, #d45d48)',
                      }}
                    >
                      <p className="text-xs opacity-80">Guten Morgen</p>
                      <p className="font-bold text-lg">Familie Müller</p>
                    </div>
                    <div className="p-3 space-y-2">
                      <div
                        onClick={() => {
                          handleLogin();
                          setShowMoodTracker(true);
                        }}
                        className="h-20 rounded-xl border border-orange-100 flex items-center justify-center cursor-pointer hover:shadow-md transition-all"
                        style={{
                          background:
                            'linear-gradient(to bottom right, #fff7ed, #ffedd5)',
                        }}
                      >
                        <div className="text-center">
                          <Heart
                            size={20}
                            className="mx-auto mb-1"
                            style={{ color: '#e07a5f' }}
                          />
                          <p
                            className="font-bold text-xs"
                            style={{ color: '#e07a5f' }}
                          >
                            Mood Tracker
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-16 bg-teal-50 rounded-xl flex items-center justify-center cursor-pointer hover:bg-teal-100 transition-colors">
                          <Calendar size={18} className="text-teal-600" />
                        </div>
                        <div className="h-16 bg-purple-50 rounded-xl flex items-center justify-center cursor-pointer hover:bg-purple-100 transition-colors">
                          <BookOpen size={18} className="text-purple-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* PROBLEM SOLVER */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span
              className="font-bold tracking-wider uppercase text-sm mb-3 block"
              style={{ color: '#e07a5f' }}
            >
              Lösungen finden
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Was beschäftigt euch gerade?
            </h2>
            <p className="text-gray-500 text-lg">
              Wähle ein Thema und sieh, wie wir helfen können.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4 flex flex-col gap-3">
              {/* Problem Buttons */}
              <button
                onClick={() => setActiveProblem('streit')}
                className={`text-left p-5 rounded-2xl transition-all border-l-4 ${
                  activeProblem === 'streit'
                    ? 'bg-orange-50 border-orange-500 shadow-lg'
                    : 'bg-white border-transparent hover:bg-stone-50 text-gray-400'
                }`}
              >
                <span
                  className={`text-lg font-bold flex items-center gap-3 ${
                    activeProblem === 'streit' ? 'text-gray-900' : ''
                  }`}
                >
                  <span className="text-2xl">⚡️</span>
                  Konflikte & Streit
                </span>
              </button>

              <button
                onClick={() => setActiveProblem('schule')}
                className={`text-left p-5 rounded-2xl transition-all border-l-4 ${
                  activeProblem === 'schule'
                    ? 'bg-blue-50 border-blue-500 shadow-lg'
                    : 'bg-white border-transparent hover:bg-stone-50 text-gray-400'
                }`}
              >
                <span
                  className={`text-lg font-bold flex items-center gap-3 ${
                    activeProblem === 'schule' ? 'text-gray-900' : ''
                  }`}
                >
                  <span className="text-2xl">📚</span>
                  Schule & Druck
                </span>
              </button>

              <button
                onClick={() => setActiveProblem('medien')}
                className={`text-left p-5 rounded-2xl transition-all border-l-4 ${
                  activeProblem === 'medien'
                    ? 'bg-purple-50 border-purple-500 shadow-lg'
                    : 'bg-white border-transparent hover:bg-stone-50 text-gray-400'
                }`}
              >
                <span
                  className={`text-lg font-bold flex items-center gap-3 ${
                    activeProblem === 'medien' ? 'text-gray-900' : ''
                  }`}
                >
                  <span className="text-2xl">📱</span>
                  Medien & Gaming
                </span>
              </button>
            </div>

            {/* Problem Content Cards */}
            <div className="md:col-span-8">
              {activeProblem === 'streit' && (
                <div
                  className="rounded-3xl p-10 min-h-[400px] flex flex-col justify-center relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(to bottom right, #fee2e2, #fff7ed)',
                  }}
                >
                  <div className="absolute top-0 right-0 w-80 h-80 bg-white/30 rounded-full blur-3xl"></div>
                  <div className="relative z-10">
                    <span className="text-6xl mb-6 block">⚡️</span>
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">
                      Wenn es zu Hause knallt.
                    </h3>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                      Konflikte sind normal. Wir zeigen euch, wie ihr aus dem
                      'Kampf-Modus' herauskommt.
                    </p>
                    <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl inline-flex items-center gap-4 mb-8 border border-white shadow-sm">
                      <div
                        className="p-2 rounded-lg text-white"
                        style={{ backgroundColor: '#e07a5f' }}
                      >
                        <Smartphone size={18} />
                      </div>
                      <span className="font-bold text-stone-700 text-sm">
                        5-Minuten Cool-Down Timer
                      </span>
                    </div>
                    <div>
                      <Button
                        icon={ArrowRight}
                        onClick={() =>
                          isLoggedIn
                            ? showToast('Feature kommt bald!', 'info')
                            : handleLogin()
                        }
                      >
                        {isLoggedIn ? 'Tool öffnen' : 'Jetzt starten'}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {activeProblem === 'schule' && (
                <div
                  className="rounded-3xl p-10 min-h-[400px] flex flex-col justify-center relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(to bottom right, #dbeafe, #ede9fe)',
                  }}
                >
                  <div className="absolute top-0 right-0 w-80 h-80 bg-white/30 rounded-full blur-3xl"></div>
                  <div className="relative z-10">
                    <span className="text-6xl mb-6 block">📚</span>
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">
                      Schulstress ohne Drama.
                    </h3>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                      Prüfungsangst oder Hausaufgaben-Krieg? Entdeckt
                      Strategien, die funktionieren.
                    </p>
                    <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl inline-flex items-center gap-4 mb-8 border border-white shadow-sm">
                      <div className="bg-blue-500 p-2 rounded-lg text-white">
                        <Smartphone size={18} />
                      </div>
                      <span className="font-bold text-stone-700 text-sm">
                        Workshop: Lernen lernen
                      </span>
                    </div>
                    <div>
                      <Button
                        icon={ArrowRight}
                        onClick={() =>
                          isLoggedIn
                            ? showToast('Feature kommt bald!', 'info')
                            : handleLogin()
                        }
                      >
                        {isLoggedIn ? 'Tool öffnen' : 'Jetzt starten'}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {activeProblem === 'medien' && (
                <div
                  className="rounded-3xl p-10 min-h-[400px] flex flex-col justify-center relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(to bottom right, #f3e8ff, #fce7f3)',
                  }}
                >
                  <div className="absolute top-0 right-0 w-80 h-80 bg-white/30 rounded-full blur-3xl"></div>
                  <div className="relative z-10">
                    <span className="text-6xl mb-6 block">📱</span>
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">
                      Digital Balance finden.
                    </h3>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                      Zwischen Gaming und Real Life. Regeln, die Teenager
                      verstehen.
                    </p>
                    <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl inline-flex items-center gap-4 mb-8 border border-white shadow-sm">
                      <div className="bg-purple-500 p-2 rounded-lg text-white">
                        <Smartphone size={18} />
                      </div>
                      <span className="font-bold text-stone-700 text-sm">
                        Mediennutzungsvertrag
                      </span>
                    </div>
                    <div>
                      <Button
                        icon={ArrowRight}
                        onClick={() =>
                          isLoggedIn
                            ? showToast('Feature kommt bald!', 'info')
                            : handleLogin()
                        }
                      >
                        {isLoggedIn ? 'Tool öffnen' : 'Jetzt starten'}
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        className="py-24 px-6"
        style={{ background: 'linear-gradient(to bottom, #fffaf5, white)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span
              className="font-bold tracking-wider uppercase text-sm mb-3 block"
              style={{ color: '#e07a5f' }}
            >
              Das Ökosystem
            </span>
            <h2 className="text-4xl md:text-5xl font-bold">
              Alles an einem Ort.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature Card 1 */}
            <div
              onClick={() => setShowMoodTracker(true)}
              className="bg-white p-8 rounded-3xl border border-stone-100 shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                style={{
                  background:
                    'linear-gradient(to bottom right, #fed7aa, #fff7ed)',
                }}
              >
                <Smartphone size={28} className="text-gray-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Die Family App
              </h3>
              <p className="text-gray-500 leading-relaxed mb-4">
                Mood-Tracker, Lern-Snacks und der Family Compass für klare
                Orientierung.
              </p>
              <span
                className="font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
                style={{ color: '#e07a5f' }}
              >
                Entdecken <ChevronRight size={18} />
              </span>
            </div>

            {/* Feature Card 2 */}
            <div
              onClick={() => setShowWorkshopModal(true)}
              className="bg-white p-8 rounded-3xl border border-stone-100 shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                style={{
                  background:
                    'linear-gradient(to bottom right, #e9d5ff, #faf5ff)',
                }}
              >
                <Video size={28} className="text-gray-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Workshops & Events
              </h3>
              <p className="text-gray-500 leading-relaxed mb-4">
                Yoga für Kids, 'Eltern-TÜV' oder Pubertäts-Talks. Live oder zum
                Streamen.
              </p>
              <span
                className="font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
                style={{ color: '#e07a5f' }}
              >
                Entdecken <ChevronRight size={18} />
              </span>
            </div>

            {/* Feature Card 3 */}
            <div
              onClick={() => setCurrentPage('community')}
              className="bg-white p-8 rounded-3xl border border-stone-100 shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                style={{
                  background:
                    'linear-gradient(to bottom right, #99f6e4, #f0fdfa)',
                }}
              >
                <Users size={28} className="text-gray-800" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Das Dorf (Community)
              </h3>
              <p className="text-gray-500 leading-relaxed mb-4">
                Tausche dich mit Eltern aus. Moderiert von Experten, frei von
                Hate.
              </p>
              <span
                className="font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
                style={{ color: '#e07a5f' }}
              >
                Entdecken <ChevronRight size={18} />
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const CommunityView = () => (
    <div className="pt-28 pb-20 px-4 md:px-6 min-h-screen bg-stone-50 overflow-x-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8 lg:mb-12">
        <div
          className="rounded-2xl lg:rounded-3xl p-6 md:p-10 lg:p-16 text-white relative overflow-hidden shadow-2xl"
          style={{
            background: 'linear-gradient(to bottom right, #3d405b, #2d3047)',
          }}
        >
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] opacity-20 translate-x-1/2 -translate-y-1/2"
            style={{ backgroundColor: '#e07a5f' }}
          ></div>
          <div className="relative z-10 max-w-2xl">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-6"
              style={{ backgroundColor: '#e07a5f' }}
            >
              <Users size={14} /> Das Dorf
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Gemeinsam statt Einsam.
            </h1>
            <p className="text-xl text-stone-300 mb-8 leading-relaxed">
              Ein sicherer Hafen für echten Austausch. Moderiert von Experten.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm">
                <ShieldCheck size={16} style={{ color: '#e07a5f' }} />
                <span>24/7 Moderation</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm">
                <Lock size={16} style={{ color: '#e07a5f' }} />
                <span>100% Datenschutz</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm">
                <Heart size={16} style={{ color: '#e07a5f' }} />
                <span>2.500+ Mitglieder</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-6 lg:gap-8">
        {/* Sidebar */}
        <div className="md:col-span-3">
          <div className="bg-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl border border-stone-100 shadow-sm md:sticky md:top-28">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Filter size={18} /> Räume
            </h3>
            <ul className="space-y-1">
              {communityRooms.map((room, i) => (
                <li
                  key={room}
                  onClick={() => setActiveRoom(i)}
                  className={`p-3 rounded-xl cursor-pointer transition-all flex justify-between items-center text-sm ${
                    activeRoom === i
                      ? 'bg-orange-50 font-bold shadow-sm'
                      : 'hover:bg-stone-50 text-gray-600'
                  }`}
                  style={activeRoom === i ? { color: '#e07a5f' } : {}}
                >
                  {room}
                  {room.includes('Teens') && (
                    <Lock size={14} className="text-gray-400" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Feed */}
        <div className="md:col-span-6 space-y-6">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-3.5 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Themen durchsuchen..."
                className="w-full pl-12 pr-4 py-3 rounded-full border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all bg-white"
                style={{ '--tw-ring-color': '#fed7aa' }}
              />
            </div>
            <Button
              onClick={() =>
                isLoggedIn ? setShowNewPostModal(true) : handleLogin()
              }
            >
              + Beitrag
            </Button>
          </div>

          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white p-6 rounded-3xl border border-stone-100 hover:shadow-lg transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${getAvatarClasses(
                      post.colorType
                    )}`}
                  >
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm flex items-center gap-2">
                      {post.author}
                      {post.isExpert && (
                        <ShieldCheck size={14} style={{ color: '#e07a5f' }} />
                      )}
                    </p>
                    <p className="text-xs text-gray-400">{post.role}</p>
                  </div>
                </div>
                <div className="bg-stone-50 px-2 py-1 rounded text-xs text-stone-500">
                  vor 2 Std.
                </div>
              </div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: '#3d405b' }}
              >
                {post.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {post.text}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-stone-50 text-stone-600 rounded-md hover:bg-orange-50 cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-6 border-t border-stone-50 pt-4 text-sm">
                <button
                  onClick={() => likePost(post.id)}
                  className={`flex items-center gap-2 transition-colors ${
                    post.liked ? '' : 'text-gray-400 hover:text-orange-500'
                  }`}
                  style={post.liked ? { color: '#e07a5f' } : {}}
                >
                  <Heart
                    size={16}
                    fill={post.liked ? 'currentColor' : 'none'}
                  />{' '}
                  {post.likes}
                </button>
                <button className="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors">
                  <MessageSquare size={16} /> {post.comments}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Sidebar */}
        <div className="md:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Unsere Experten</h3>
            <div className="space-y-3">
              {[
                { name: 'Dr. Lena Bach', role: 'Psychologin', online: true },
                { name: 'Tom Wiese', role: 'Sozialpädagoge', online: false },
                {
                  name: 'Marie Schneider',
                  role: 'Familientherapeutin',
                  online: true,
                },
              ].map((exp, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-50 cursor-pointer"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-gray-600"
                    style={{
                      background:
                        'linear-gradient(to bottom right, #f5f5f4, #e7e5e4)',
                    }}
                  >
                    {exp.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">{exp.name}</p>
                    <p className="text-xs text-gray-500">{exp.role}</p>
                  </div>
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      exp.online ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          {isLoggedIn && (
            <div
              className="p-6 rounded-3xl border border-amber-100"
              style={{
                background:
                  'linear-gradient(to bottom right, #fef3c7, #ffedd5)',
              }}
            >
              <h3 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
                <Award size={18} /> Dein Status
              </h3>
              <p className="text-sm text-amber-700 mb-3">
                Level {userProfile.level} • {userProfile.xp} XP
              </p>
              <ProgressBar value={userProfile.xp} max={userProfile.xpToNext} />
              <p className="text-xs text-amber-600 mt-2">
                Noch {userProfile.xpToNext - userProfile.xp} XP bis Level{' '}
                {userProfile.level + 1}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // --- MODALS ---

  const OnboardingModal = () => (
    <Modal isOpen={showOnboarding} onClose={() => setShowOnboarding(false)}>
      <div className="text-center">
        {onboardingStep === 1 && (
          <>
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{
                background:
                  'linear-gradient(to bottom right, #fed7aa, #fef3c7)',
              }}
            >
              <Sparkles size={36} style={{ color: '#e07a5f' }} />
            </div>
            <h2 className="text-2xl font-bold mb-4">
              Willkommen bei YourFamilyCenter! 🎉
            </h2>
            <p className="text-gray-600 mb-8">
              Lass uns gemeinsam eure Familien-Reise starten. In 3 kurzen
              Schritten richten wir alles für euch ein.
            </p>
            <Button
              className="w-full"
              onClick={() => setOnboardingStep(2)}
              icon={ArrowRight}
            >
              Los geht's
            </Button>
          </>
        )}
        {onboardingStep === 2 && (
          <>
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{
                background:
                  'linear-gradient(to bottom right, #99f6e4, #ccfbf1)',
              }}
            >
              <Target size={36} className="text-teal-600" />
            </div>
            <h2 className="text-2xl font-bold mb-4">
              Was ist euer erstes Ziel?
            </h2>
            <p className="text-gray-600 mb-6">
              Wähle einen Fokus für diese Woche.
            </p>
            <div className="space-y-3 text-left mb-8">
              {[
                'Mehr Quality Time',
                'Weniger Konflikte',
                'Bessere Kommunikation',
                'Digital Detox',
              ].map((goal, i) => (
                <button
                  key={goal}
                  className="w-full p-4 rounded-xl border border-stone-200 hover:border-orange-400 hover:bg-orange-50 text-left transition-all flex items-center gap-3"
                  onClick={() => setOnboardingStep(3)}
                >
                  <span className="text-2xl">
                    {['👨‍👩‍👧‍👦', '☮️', '💬', '📵'][i]}
                  </span>
                  <span className="font-medium">{goal}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {onboardingStep === 3 && (
          <>
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{
                background:
                  'linear-gradient(to bottom right, #bbf7d0, #dcfce7)',
              }}
            >
              <CheckCircle2 size={36} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Alles bereit! 🚀</h2>
            <p className="text-gray-600 mb-8">
              Dein Dashboard ist eingerichtet. Starte jetzt mit dem Family
              Compass oder erkunde die Community.
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  setShowOnboarding(false);
                  setOnboardingStep(1);
                }}
              >
                Dashboard
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setShowOnboarding(false);
                  setShowCompassModal(true);
                  setOnboardingStep(1);
                }}
                icon={Compass}
              >
                Compass
              </Button>
            </div>
          </>
        )}
        {onboardingStep > 1 && onboardingStep < 3 && (
          <button
            onClick={() => setOnboardingStep((s) => s - 1)}
            className="mt-4 text-sm text-gray-500 hover:text-gray-700"
          >
            ← Zurück
          </button>
        )}
      </div>
    </Modal>
  );

  const MoodTrackerModal = () => (
    <Modal
      isOpen={showMoodTracker}
      onClose={() => {
        setShowMoodTracker(false);
        setSelectedMood(null);
      }}
      title="Wie geht es euch heute?"
    >
      <p className="text-gray-600 mb-6">
        Wähle die Stimmung, die am besten passt.
      </p>

      <div className="grid grid-cols-4 gap-3 mb-6">
        <button
          onClick={() => setSelectedMood('great')}
          className={`p-4 rounded-2xl border-2 transition-all ${
            selectedMood === 'great'
              ? 'bg-green-100 border-green-300 scale-105'
              : 'border-transparent bg-stone-50 hover:bg-stone-100'
          }`}
        >
          <span className="text-3xl block mb-1">😊</span>
          <span className="text-sm font-medium">Super</span>
        </button>
        <button
          onClick={() => setSelectedMood('good')}
          className={`p-4 rounded-2xl border-2 transition-all ${
            selectedMood === 'good'
              ? 'bg-teal-100 border-teal-300 scale-105'
              : 'border-transparent bg-stone-50 hover:bg-stone-100'
          }`}
        >
          <span className="text-3xl block mb-1">🙂</span>
          <span className="text-sm font-medium">Gut</span>
        </button>
        <button
          onClick={() => setSelectedMood('okay')}
          className={`p-4 rounded-2xl border-2 transition-all ${
            selectedMood === 'okay'
              ? 'bg-amber-100 border-amber-300 scale-105'
              : 'border-transparent bg-stone-50 hover:bg-stone-100'
          }`}
        >
          <span className="text-3xl block mb-1">😐</span>
          <span className="text-sm font-medium">Okay</span>
        </button>
        <button
          onClick={() => setSelectedMood('bad')}
          className={`p-4 rounded-2xl border-2 transition-all ${
            selectedMood === 'bad'
              ? 'bg-red-100 border-red-300 scale-105'
              : 'border-transparent bg-stone-50 hover:bg-stone-100'
          }`}
        >
          <span className="text-3xl block mb-1">😔</span>
          <span className="text-sm font-medium">Schwer</span>
        </button>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Notiz (optional)
        </label>
        <textarea
          value={moodNote}
          onChange={(e) => setMoodNote(e.target.value)}
          placeholder="Was hat die Stimmung beeinflusst?"
          className="w-full p-3 rounded-xl border border-stone-200 focus:outline-none focus:border-orange-400 resize-none h-24"
        />
      </div>

      <Button
        className="w-full"
        onClick={submitMood}
        disabled={!selectedMood}
        icon={Check}
      >
        Speichern (+25 XP)
      </Button>
    </Modal>
  );

  const CompassModal = () => (
    <Modal
      isOpen={showCompassModal}
      onClose={() => {
        setShowCompassModal(false);
        setCompassStep(0);
        setCompassAnswers({});
      }}
      title={
        compassStep < compassQuestions.length
          ? `Frage ${compassStep + 1} von ${compassQuestions.length}`
          : 'Ergebnis'
      }
    >
      {compassStep < compassQuestions.length ? (
        <>
          <ProgressBar
            value={compassStep + 1}
            max={compassQuestions.length}
            color="purple"
          />
          <h3 className="text-xl font-bold mt-6 mb-4">
            {compassQuestions[compassStep].q}
          </h3>
          <div className="space-y-3">
            {compassQuestions[compassStep].options.map((opt, i) => (
              <button
                key={opt}
                onClick={() => {
                  setCompassAnswers({ ...compassAnswers, [compassStep]: i });
                  if (compassStep < compassQuestions.length - 1) {
                    setCompassStep((s) => s + 1);
                  } else {
                    setCompassStep(compassQuestions.length);
                  }
                }}
                className={`w-full p-4 rounded-xl border text-left transition-all hover:border-orange-400 hover:bg-orange-50 ${
                  compassAnswers[compassStep] === i
                    ? 'border-orange-400 bg-orange-50'
                    : 'border-stone-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {compassStep > 0 && (
            <button
              onClick={() => setCompassStep((s) => s - 1)}
              className="mt-4 text-sm text-gray-500 hover:text-gray-700"
            >
              ← Zurück
            </button>
          )}
        </>
      ) : (
        <div className="text-center">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{
              background: 'linear-gradient(to bottom right, #e9d5ff, #fce7f3)',
            }}
          >
            <Compass size={40} className="text-purple-600" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Euer Family Score: 72/100</h3>
          <p className="text-gray-600 mb-6">
            Ihr seid auf einem guten Weg! Besonders stark seid ihr bei der
            gemeinsamen Zeit. Kommunikation könnte noch verbessert werden.
          </p>

          <div className="bg-stone-50 p-4 rounded-xl mb-6 text-left">
            <h4 className="font-bold mb-3">Empfohlene nächste Schritte:</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Check size={16} className="text-green-500" /> Workshop
                "Kommunikation in der Familie"
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-green-500" /> Täglich 5 Min.
                Check-in einführen
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-green-500" /> Familien-Meeting
                am Sonntag
              </li>
            </ul>
          </div>

          <Button
            className="w-full"
            onClick={() => {
              setShowCompassModal(false);
              setCompassStep(0);
              showToast('Ergebnisse gespeichert! 📊');
              setUserProfile((p) => ({
                ...p,
                xp: Math.min(p.xp + 100, p.xpToNext),
              }));
            }}
          >
            Ergebnisse speichern (+100 XP)
          </Button>
        </div>
      )}
    </Modal>
  );

  const WorkshopModal = () => (
    <Modal
      isOpen={showWorkshopModal}
      onClose={() => setShowWorkshopModal(false)}
      title="Workshops & Events"
    >
      <div className="space-y-4">
        <div
          className="p-5 rounded-2xl"
          style={{ background: 'linear-gradient(to right, #fed7aa, #fef3c7)' }}
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-lg">Eltern-Kraft-Training</h3>
              <p className="text-sm text-gray-600">Dr. Lena Bach</p>
            </div>
            <span className="bg-white px-3 py-1 rounded-full text-xs font-bold">
              Morgen, 19:00
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">12 Plätze frei</span>
            <Button
              size="sm"
              onClick={() => {
                setShowWorkshopModal(false);
                showToast('Angemeldet für "Eltern-Kraft-Training"! 🎉');
              }}
            >
              Anmelden
            </Button>
          </div>
        </div>

        <div
          className="p-5 rounded-2xl"
          style={{ background: 'linear-gradient(to right, #e9d5ff, #fce7f3)' }}
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-lg">Teen-Talk: Medien & Gaming</h3>
              <p className="text-sm text-gray-600">Tom Wiese</p>
            </div>
            <span className="bg-white px-3 py-1 rounded-full text-xs font-bold">
              Fr, 16:00
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">8 Plätze frei</span>
            <Button
              size="sm"
              onClick={() => {
                setShowWorkshopModal(false);
                showToast('Angemeldet für "Teen-Talk"! 🎉');
              }}
            >
              Anmelden
            </Button>
          </div>
        </div>

        <div
          className="p-5 rounded-2xl"
          style={{ background: 'linear-gradient(to right, #99f6e4, #ccfbf1)' }}
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-lg">Familien-Yoga</h3>
              <p className="text-sm text-gray-600">Marie Schneider</p>
            </div>
            <span className="bg-white px-3 py-1 rounded-full text-xs font-bold">
              So, 10:00
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">20 Plätze frei</span>
            <Button
              size="sm"
              onClick={() => {
                setShowWorkshopModal(false);
                showToast('Angemeldet für "Familien-Yoga"! 🎉');
              }}
            >
              Anmelden
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );

  const NewPostModal = () => (
    <Modal
      isOpen={showNewPostModal}
      onClose={() => setShowNewPostModal(false)}
      title="Neuer Beitrag"
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Titel
          </label>
          <input
            type="text"
            value={newPostTitle}
            onChange={(e) => setNewPostTitle(e.target.value)}
            placeholder="Worum geht es?"
            className="w-full p-3 rounded-xl border border-stone-200 focus:outline-none focus:border-orange-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Deine Nachricht
          </label>
          <textarea
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            placeholder="Teile deine Gedanken, Fragen oder Erfahrungen..."
            className="w-full p-3 rounded-xl border border-stone-200 focus:outline-none focus:border-orange-400 resize-none h-32"
          />
        </div>
        <Button
          className="w-full"
          onClick={submitNewPost}
          disabled={!newPostTitle || !newPostText}
          icon={Send}
        >
          Veröffentlichen (+50 XP)
        </Button>
      </div>
    </Modal>
  );

  // --- MAIN RENDER ---

  return (
    <div
      className="min-h-screen text-gray-800 overflow-x-hidden"
      style={{ backgroundColor: '#fffaf5' }}
    >
      {/* HEADER */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div
              className="w-9 h-9 rounded-xl shadow-sm group-hover:rotate-6 transition-transform"
              style={{
                background:
                  'linear-gradient(to bottom right, #e07a5f, #d45d48)',
                transform: 'rotate(3deg)',
              }}
            ></div>
            <span className="text-2xl font-bold tracking-tight">
              YourFamily<span style={{ color: '#e07a5f' }}>Center</span>
            </span>
          </div>

          <div className="hidden md:flex gap-8 font-medium text-gray-600">
            <button
              onClick={() => setCurrentPage('home')}
              className={`hover:text-orange-500 transition-colors relative ${
                currentPage === 'home' ? 'font-bold' : ''
              }`}
              style={currentPage === 'home' ? { color: '#e07a5f' } : {}}
            >
              Startseite
              {currentPage === 'home' && (
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                  style={{ backgroundColor: '#e07a5f' }}
                ></span>
              )}
            </button>
            <button
              onClick={() => setCurrentPage('community')}
              className={`hover:text-orange-500 transition-colors relative ${
                currentPage === 'community' ? 'font-bold' : ''
              }`}
              style={currentPage === 'community' ? { color: '#e07a5f' } : {}}
            >
              Community
              {currentPage === 'community' && (
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                  style={{ backgroundColor: '#e07a5f' }}
                ></span>
              )}
            </button>
          </div>

          <div className="hidden md:flex gap-3 items-center">
            {isLoggedIn ? (
              <>
                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 hover:bg-stone-100 rounded-full relative"
                  >
                    <Bell size={20} />
                    {notifications.some((n) => n.unread) && (
                      <span
                        className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: '#e07a5f' }}
                      ></span>
                    )}
                  </button>
                  {showNotifications && (
                    <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-stone-100 p-2 z-50">
                      <h4 className="font-bold px-3 py-2">
                        Benachrichtigungen
                      </h4>
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3 rounded-xl text-sm hover:bg-stone-50 cursor-pointer ${
                            n.unread ? 'bg-orange-50' : ''
                          }`}
                        >
                          {n.text}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 p-2 hover:bg-stone-100 rounded-full"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
                      style={{
                        background:
                          'linear-gradient(to bottom right, #fed7aa, #fdba74)',
                      }}
                    >
                      {userProfile.name.charAt(0)}
                    </div>
                  </button>
                  {showUserMenu && (
                    <div className="absolute right-0 top-12 w-64 bg-white rounded-2xl shadow-xl border border-stone-100 p-2 z-50">
                      <div className="p-3 border-b border-stone-100">
                        <p className="font-bold">{userProfile.name}</p>
                        <p className="text-sm text-gray-500">
                          Level {userProfile.level} • {userProfile.xp} XP
                        </p>
                        <div className="mt-2">
                          <ProgressBar
                            value={userProfile.xp}
                            max={userProfile.xpToNext}
                          />
                        </div>
                      </div>
                      <button className="w-full p-3 text-left hover:bg-stone-50 rounded-xl flex items-center gap-3">
                        <Settings size={18} /> Einstellungen
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full p-3 text-left hover:bg-red-50 text-red-600 rounded-xl flex items-center gap-3"
                      >
                        <LogOut size={18} /> Abmelden
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={handleLogin}>
                  Login
                </Button>
                <Button onClick={handleLogin}>Kostenlos starten</Button>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 hover:bg-stone-100 rounded-xl"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-white border-t border-stone-100 p-6 flex flex-col gap-4 shadow-xl">
            <button
              onClick={() => {
                setCurrentPage('home');
                setMobileMenu(false);
              }}
              className="font-bold text-lg text-left p-3 hover:bg-stone-50 rounded-xl"
            >
              Startseite
            </button>
            <button
              onClick={() => {
                setCurrentPage('community');
                setMobileMenu(false);
              }}
              className="font-bold text-lg text-left p-3 hover:bg-stone-50 rounded-xl"
            >
              Community
            </button>
            <hr className="border-stone-100" />
            {isLoggedIn ? (
              <Button
                variant="danger"
                onClick={handleLogout}
                className="w-full"
              >
                Abmelden
              </Button>
            ) : (
              <Button
                className="w-full"
                onClick={() => {
                  handleLogin();
                  setMobileMenu(false);
                }}
              >
                Kostenlos starten
              </Button>
            )}
          </div>
        )}
      </nav>

      {/* VIEWS */}
      {currentPage === 'home' ? <HomeView /> : <CommunityView />}

      {/* FOOTER */}
      <section
        className="py-24 px-6 text-white rounded-t-3xl mt-12"
        style={{
          background: 'linear-gradient(to bottom right, #3d405b, #2d3047)',
        }}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Bereit für den Wandel?
          </h2>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            Starte heute mit dem kostenlosen Family Compass.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              onClick={() =>
                isLoggedIn ? setShowCompassModal(true) : handleLogin()
              }
              icon={Compass}
            >
              Family Compass starten
            </Button>
          </div>
          <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-stone-400">
            <p>&copy; 2025 YourFamilyCenter</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">
                Impressum
              </a>
              <a href="#" className="hover:text-white">
                Datenschutz
              </a>
              <a href="#" className="hover:text-white">
                Kontakt
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MODALS */}
      <OnboardingModal />
      <MoodTrackerModal />
      <CompassModal />
      <WorkshopModal />
      <NewPostModal />

      {/* TOAST */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Click outside handlers */}
      {(showNotifications || showUserMenu) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowNotifications(false);
            setShowUserMenu(false);
          }}
        ></div>
      )}
    </div>
  );
}
