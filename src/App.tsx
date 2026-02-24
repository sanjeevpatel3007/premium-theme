/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Trophy, 
  Award, 
  Users, 
  Settings, 
  ChevronRight, 
  Play, 
  Flame, 
  Gift,
  CheckCircle2,
  Search,
  Bell,
  User,
  Mail,
  MoreVertical,
  LogOut,
  MessageSquare,
  CheckSquare,
  UserCircle,
  CreditCard,
  Info,
  Palette,
  Moon,
  Sun,
  Crown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts';

type ThemeType = 'light' | 'solar' | 'dark' | 'midnight' | 'premium';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}

const SidebarItem = ({ icon: Icon, label, active = false }: SidebarItemProps) => (
  <div className={`flex items-center gap-3 px-4 py-2.5 rounded-xl cursor-pointer transition-all duration-300 group ${
    active 
      ? 'bg-brand-primary text-white shadow-brand scale-[1.02]' 
      : 'text-brand-text-muted hover:bg-brand-primary/10 hover:text-brand-primary'
  }`}>
    <Icon size={18} className={`transition-transform duration-300 ${active ? '' : 'group-hover:scale-110'}`} />
    <span className="font-medium text-sm">{label}</span>
  </div>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="px-4 mt-6 mb-2 text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">{children}</p>
);

const AppTooltip = ({ text, children }: { text: string, children: React.ReactNode }) => (
  <div className="group relative flex items-center">
    {children}
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50">
      <div className="bg-brand-text text-brand-card text-[10px] py-1 px-2 rounded shadow-lg whitespace-nowrap border border-brand-border">
        {text}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-brand-text"></div>
      </div>
    </div>
  </div>
);

const QuickStatCard = ({ icon: Icon, label, value, colorClass, tooltip }: { icon: any, label: string, value: string, colorClass: string, tooltip?: string }) => (
  <div className="bg-brand-card p-4 rounded-2xl border border-brand-border shadow-sm flex items-center gap-4 flex-1 min-w-[200px] group transition-all duration-300 hover:shadow-md">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${colorClass}`}>
      <Icon size={20} />
    </div>
    <div className="flex-1">
      <div className="flex items-center gap-1">
        <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">{label}</p>
        {tooltip && (
          <AppTooltip text={tooltip}>
            <Info size={10} className="text-brand-text-muted/50" />
          </AppTooltip>
        )}
      </div>
      <p className="text-sm font-bold text-brand-text">{value}</p>
    </div>
    <MoreVertical size={14} className="text-brand-text-muted/30" />
  </div>
);

const ModuleCard = ({ title, topics, lessons, progress = 0, mentor, image }: { title: string, topics: number, lessons: number, progress?: number, mentor: string, image: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-brand-card rounded-brand border border-brand-border shadow-brand overflow-hidden flex flex-col group"
  >
    <div className="relative h-40 overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
      <div className="absolute top-3 right-3 p-2 bg-black/20 backdrop-blur-md rounded-full text-white cursor-pointer hover:bg-black/40 transition-colors">
        <CheckSquare size={16} />
      </div>
      <div className="absolute bottom-3 left-3 bg-brand-accent/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
        Module
      </div>
      
      {/* Prominent Progress Overlay */}
      <div className="absolute top-3 left-3 flex items-center gap-2 bg-brand-card/90 backdrop-blur-md px-2 py-1 rounded-lg shadow-sm">
        <div className="relative w-4 h-4">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="15" className="text-brand-text-muted/10" />
            <circle 
              cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="15" 
              strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - progress / 100)}
              strokeLinecap="round"
              className="text-brand-primary"
            />
          </svg>
        </div>
        <span className="text-[10px] font-bold text-brand-text">{progress}%</span>
      </div>
    </div>
    <div className="p-5 flex-1 flex flex-col">
      <h3 className="text-sm font-bold text-brand-text mb-2 line-clamp-2 leading-snug group-hover:text-brand-primary transition-colors">{title}</h3>
      <div className="flex items-center gap-2 text-[10px] font-semibold text-brand-text-muted mb-4">
        <span className="flex items-center gap-1"><BookOpen size={12} /> {topics} topics</span>
        <span className="w-1 h-1 bg-brand-border rounded-full"></span>
        <span className="flex items-center gap-1"><Play size={12} /> {lessons} lessons</span>
        <span className="w-1 h-1 bg-brand-border rounded-full"></span>
        <span className="text-brand-primary font-bold">{progress}% done</span>
      </div>
      
      <div className="mt-auto flex items-center justify-between pt-4 border-t border-brand-border/30">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-brand-bg flex items-center justify-center overflow-hidden border border-brand-border">
            <User size={14} className="text-brand-text-muted" />
          </div>
          <span className="text-[10px] font-bold text-brand-text-muted">{mentor}</span>
        </div>
        <button className="text-[10px] font-bold text-brand-primary flex items-center gap-1 hover:underline">
          View Module <ChevronRight size={12} />
        </button>
      </div>
    </div>
  </motion.div>
);

const chartData = [
  { name: '1-10 Aug', value: 35 },
  { name: '11-20 Aug', value: 45 },
  { name: '21-30 Aug', value: 60 },
  { name: '1-10 Sep', value: 30 },
];

export default function App() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeType>('light');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const themes: { id: ThemeType; name: string; icon: any; color: string }[] = [
    { id: 'light', name: 'Light Premium', icon: Sun, color: 'bg-slate-800' },
    { id: 'solar', name: 'Solar Light', icon: Palette, color: 'bg-amber-100' },
    { id: 'dark', name: 'Dark Slate', icon: Moon, color: 'bg-slate-700' },
    { id: 'midnight', name: 'Midnight Dark', icon: Moon, color: 'bg-black' },
    { id: 'premium', name: 'Premium Gold', icon: Crown, color: 'bg-[#C5A059]' },
  ];

  const performers = [
    { name: 'Sahil Jain', watched: 116 },
    { name: 'Kartikeya Shukla', watched: 108 },
    { name: 'Sanjaykumar M K', watched: 107 },
    { name: 'Sanjeev Patel', watched: 2, isUser: true },
  ];

  return (
    <div className="flex min-h-screen bg-brand-bg font-sans transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-card border-r border-brand-border flex flex-col sticky top-0 h-screen overflow-y-auto z-20">
        <div className="p-8 pb-4">
          <div className="flex items-center gap-2 text-brand-primary">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white">
              <Flame size={20} fill="currentColor" />
            </div>
            <span className="font-bold text-lg tracking-tight text-brand-text">Build Fast <span className="text-brand-text-muted font-medium">AI</span></span>
          </div>
          <div className="mt-1 text-[10px] font-bold text-brand-accent uppercase tracking-[0.2em] ml-10">Premium</div>
        </div>

        <nav className="flex-1 px-4 pb-8">
          <SectionLabel>Overview</SectionLabel>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active />
          <SidebarItem icon={BookOpen} label="Modules" />
          <SidebarItem icon={Trophy} label="Capstone" />
          <SidebarItem icon={Users} label="Leaderboard" />
          <SidebarItem icon={Award} label="Certificates" />

          <SectionLabel>Community</SectionLabel>
          <SidebarItem icon={Gift} label="Referrals" />
          <SidebarItem icon={MessageSquare} label="Feedback" />

          <SectionLabel>Settings</SectionLabel>
          <SidebarItem icon={Settings} label="Setting" />
          <SidebarItem icon={LogOut} label="Logout" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-brand-card/80 backdrop-blur-md border-b border-brand-border flex items-center justify-between px-10 sticky top-0 z-30">
          <div className="flex-1 max-w-xl">
            <div className="flex items-center gap-4 bg-brand-bg px-4 py-2.5 rounded-2xl border border-brand-border w-full">
              <Search size={18} className="text-brand-text-muted" />
              <input type="text" placeholder="Search your course...." className="bg-transparent border-none outline-none text-sm w-full text-brand-text placeholder:text-brand-text-muted" />
            </div>
          </div>
          
          <div className="flex items-center gap-4 ml-8">
            {/* Theme Selector Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsThemeOpen(!isThemeOpen)}
                className="p-2.5 bg-brand-bg text-brand-text-muted rounded-full hover:bg-brand-primary/10 hover:text-brand-primary transition-all flex items-center gap-2"
              >
                <Palette size={20} />
                <span className="hidden md:block text-[10px] font-bold uppercase tracking-wider">Themes</span>
              </button>
              
              <AnimatePresence>
                {isThemeOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-2 w-64 bg-brand-card rounded-2xl shadow-xl border border-brand-border overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-brand-border">
                      <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">Premium Themes</p>
                    </div>
                    <div className="p-2 grid grid-cols-1 gap-1">
                      {themes.map((t) => (
                        <button 
                          key={t.id}
                          onClick={() => {
                            setTheme(t.id);
                            setIsThemeOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all ${
                            theme === t.id 
                              ? 'bg-brand-primary/10 text-brand-primary font-bold' 
                              : 'text-brand-text-muted hover:bg-brand-bg hover:text-brand-text'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-lg ${t.color} flex items-center justify-center text-white`}>
                              <t.icon size={14} />
                            </div>
                            {t.name}
                          </div>
                          {theme === t.id && <CheckCircle2 size={16} />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="p-2.5 bg-brand-bg text-brand-text-muted rounded-full hover:bg-brand-bg/80 transition-colors">
              <Mail size={20} />
            </button>
            <button className="p-2.5 bg-brand-bg text-brand-text-muted rounded-full hover:bg-brand-bg/80 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-brand-card"></span>
            </button>
            
            <div className="relative flex items-center gap-3 pl-4 ml-2 border-l border-brand-border">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 hover:bg-brand-bg p-1 rounded-xl transition-colors"
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-brand-border">
                  <img src="https://picsum.photos/seed/sanjeev/100/100" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-bold text-brand-text">Sanjeev Patel</p>
                  <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">Pro Member</p>
                </div>
                <ChevronRight size={14} className={`text-brand-text-muted transition-transform duration-300 ${isProfileOpen ? 'rotate-90' : ''}`} />
              </button>

              {/* Profile Dropdown */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-56 bg-brand-card rounded-2xl shadow-xl border border-brand-border overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-brand-border">
                      <p className="text-xs font-bold text-brand-text-muted uppercase tracking-wider mb-1">Account</p>
                      <p className="text-sm font-bold text-brand-text">sanjeev@example.com</p>
                    </div>
                    <div className="p-2">
                      <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-brand-text-muted hover:bg-brand-bg hover:text-brand-primary transition-colors">
                        <UserCircle size={18} /> My Account
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-brand-text-muted hover:bg-brand-bg hover:text-brand-primary transition-colors">
                        <CreditCard size={18} /> Billing
                      </button>
                      <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-brand-text-muted hover:bg-brand-bg hover:text-brand-primary transition-colors">
                        <Settings size={18} /> Settings
                      </button>
                    </div>
                    <div className="p-2 border-t border-brand-border">
                      <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors">
                        <LogOut size={18} /> Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <div className="p-8 flex flex-col gap-8">
          {/* Hero Banner */}
          <section className="bg-brand-primary rounded-[32px] p-10 text-white shadow-brand relative overflow-hidden min-h-[280px] flex flex-col justify-center">
            <div className="relative z-10 max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 mb-4">Online Course</p>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full border-2 border-white/30 overflow-hidden shadow-lg">
                  <img src="https://picsum.photos/seed/sanjeev/100/100" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h1 className="text-4xl font-bold leading-tight">Welcome, Sanjeev Patel. Ready to build with AI?</h1>
              </div>
              <div className="flex items-center gap-4">
                <button className="bg-white text-brand-primary px-8 py-3 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-brand-accent hover:text-white transition-all shadow-lg">
                  Continue Learning <ChevronRight size={18} />
                </button>
              </div>
            </div>
            
            {/* Abstract Graphics */}
            <div className="absolute top-1/2 right-20 -translate-y-1/2 w-64 h-64 opacity-20">
              <div className="absolute inset-0 border-2 border-white rounded-full scale-150 blur-sm"></div>
              <div className="absolute inset-0 border-2 border-white rotate-45 scale-110"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Flame size={120} className="text-white" />
              </div>
            </div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-accent/20 rounded-full blur-[100px]"></div>
          </section>

          {/* Quick Stats Row */}
          <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-hide">
            <QuickStatCard icon={Play} label="2/19 watched" value="Basics of Gen AI" colorClass="bg-indigo-500/10 text-indigo-500" tooltip="Progress in current module" />
            <QuickStatCard icon={CheckSquare} label="0/6 tasks" value="Module 1 Tasks" colorClass="bg-emerald-500/10 text-emerald-500" tooltip="Pending assignments" />
            <QuickStatCard icon={Flame} label="0 Day Streak" value="Start Learning" colorClass="bg-orange-500/10 text-orange-500" tooltip="Daily learning consistency" />
          </div>

          {/* Continue Watching Section */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-brand-text">Continue Learning</h2>
              <div className="flex gap-2">
                <button className="p-2 bg-brand-card border border-brand-border rounded-full text-brand-text-muted hover:text-brand-primary transition-colors">
                  <ChevronRight size={18} className="rotate-180" />
                </button>
                <button className="p-2 bg-brand-primary text-white rounded-full shadow-brand">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ModuleCard 
                title="Basics of Gen AI and How to Get Started" 
                topics={6} 
                lessons={19} 
                mentor="AI Expert"
                image="https://picsum.photos/seed/ai1/400/300"
              />
              <ModuleCard 
                title="Chatbots and Assistants" 
                topics={6} 
                lessons={23} 
                progress={9}
                mentor="AI Expert"
                image="https://picsum.photos/seed/ai2/400/300"
              />
              <ModuleCard 
                title="Build Your AI Clone" 
                topics={5} 
                lessons={20} 
                mentor="AI Expert"
                image="https://picsum.photos/seed/ai3/400/300"
              />
            </div>
          </section>

          {/* Your Lesson / Capstone Table */}
          <section className="bg-brand-card rounded-brand border border-brand-border shadow-sm overflow-hidden">
            <div className="p-6 border-b border-brand-border flex justify-between items-center">
              <h2 className="text-lg font-bold text-brand-text">Your Capstone Project</h2>
              <button className="text-xs font-bold text-brand-primary hover:underline">See all</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-bold text-brand-text-muted uppercase tracking-widest bg-brand-bg/50">
                    <th className="px-6 py-4">Milestone</th>
                    <th className="px-6 py-4">Focus</th>
                    <th className="px-6 py-4">Description</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border/30">
                  {[
                    { milestone: 'Discovery', focus: 'Planning', desc: 'Problem discovery & planning stage' },
                    { milestone: 'Integration', focus: 'AI Models', desc: 'AI model integration & testing' },
                    { milestone: 'Interface', focus: 'Streamlit', desc: 'Streamlit UI with vector databases' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-brand-bg/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                            <Trophy size={14} />
                          </div>
                          <span className="text-sm font-bold text-brand-text">{row.milestone}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-brand-primary/5 text-brand-primary text-[10px] font-bold rounded-md uppercase tracking-wider">
                          {row.focus}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-brand-text-muted">{row.desc}</td>
                      <td className="px-6 py-4">
                        <button className="p-2 bg-brand-bg text-brand-primary rounded-full hover:bg-brand-primary hover:text-white transition-all">
                          <ChevronRight size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      {/* Right Sidebar (Statistics) */}
      <aside className="w-80 bg-brand-card border-l border-brand-border flex flex-col sticky top-0 h-screen overflow-y-auto p-8 gap-8 z-20">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-brand-text">Statistic</h2>
          <MoreVertical size={18} className="text-brand-text-muted cursor-pointer" />
        </div>

        {/* User Progress Circle */}
        <div className="flex flex-col items-center text-center">
          <div className="relative w-32 h-32 mb-6">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-brand-bg" />
              <circle 
                cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" 
                strokeDasharray="282.7" strokeDashoffset={282.7 * (1 - 0.32)}
                strokeLinecap="round" className="transition-all duration-1000 text-brand-primary"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-brand-card shadow-lg">
                <img src="https://picsum.photos/seed/sanjeev/200/200" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="absolute -top-1 -right-1 bg-brand-primary text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md">
              32%
            </div>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-bold text-brand-text">Good Morning Sanjeev 🔥</h3>
            <AppTooltip text="Your current rank is #22">
              <Info size={14} className="text-brand-text-muted" />
            </AppTooltip>
          </div>
          <p className="text-xs text-brand-text-muted leading-relaxed">Continue your learning to achieve your target!</p>
        </div>

        {/* Activity Chart */}
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                  backgroundColor: 'var(--brand-card)',
                  color: 'var(--brand-text)'
                }}
              />
              <Bar dataKey="value" radius={[6, 6, 6, 6]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 2 ? 'var(--brand-primary)' : 'var(--brand-accent)'} opacity={index === 2 ? 1 : 0.2} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-between mt-2 px-2">
            {chartData.map((d, i) => (
              <span key={i} className="text-[9px] font-bold text-brand-text-muted uppercase tracking-tighter">{d.name}</span>
            ))}
          </div>
        </div>

        {/* Interactive Referral Section */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-gradient-to-br from-brand-primary to-brand-accent p-6 rounded-brand text-white shadow-brand relative overflow-hidden group cursor-pointer"
        >
          <Gift size={32} className="mb-4 opacity-80 group-hover:scale-110 transition-transform duration-300" />
          <h3 className="text-lg font-bold mb-1">Earn ₹5,000</h3>
          <p className="text-white/70 text-xs mb-6 leading-relaxed">Refer a friend to the premium program and earn rewards for every successful signup.</p>
          <button className="w-full py-3 bg-white text-brand-primary rounded-xl font-bold text-sm hover:shadow-lg transition-all">
            Refer a Friend
          </button>
          <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
        </motion.div>

        {/* Top Performers (Styled like "Your mentor") */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-brand-text">Top Performers</h3>
            <button className="p-1 bg-brand-bg text-brand-primary rounded-md">
              <ChevronRight size={14} className="rotate-90" />
            </button>
          </div>
          <div className="flex flex-col gap-5">
            {performers.map((performer, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-brand-border">
                      <img src={`https://picsum.photos/seed/${performer.name}/100/100`} alt={performer.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-brand-card rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-text">{performer.name}</p>
                    <p className="text-[10px] text-brand-text-muted font-medium">Rank #{i + 1}</p>
                  </div>
                </div>
                <button className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${performer.isUser ? 'bg-brand-primary text-white shadow-sm' : 'bg-brand-bg text-brand-text-muted border border-brand-border hover:bg-brand-bg/80'}`}>
                  {performer.isUser ? 'You' : 'Follow'}
                </button>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-brand-primary/5 text-brand-primary rounded-2xl font-bold text-xs hover:bg-brand-primary/10 transition-all">
            See All
          </button>
        </div>
      </aside>
    </div>
  );
}
