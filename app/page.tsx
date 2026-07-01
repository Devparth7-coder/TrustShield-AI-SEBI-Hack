'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle, ArrowRight, BadgeCheck, BarChart3, BellRing, Bot, BrainCircuit, Building2,
  Check, ChevronRight, CircleDollarSign, Clock3, CloudCog, Cpu, DatabaseZap, Eye, FileText,
  Fingerprint, Gauge, Globe2, Hexagon, Image as ImageIcon, Link as LinkIcon, LockKeyhole,
  MailWarning, Menu, MessageSquareText, Mic, Network, Play, QrCode, Radar, RadioTower,
  ScanLine, ShieldAlert, ShieldCheck, Sparkles, TrendingUp, TriangleAlert, UploadCloud,
  UserCheck, Video, WalletCards, X, Zap
} from 'lucide-react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'
import * as THREE from 'three'

const navItems = ['Home', 'Features', 'Dashboard', 'Threat Intelligence', 'Verify', 'AI Assistant', 'Pricing', 'About', 'Contact']
const palette = ['#3B82F6', '#06B6D4', '#22C55E', '#FACC15', '#EF4444']

const scanReports: Record<string, any> = {
  EMAIL: { title: 'EMAIL RESULT', scoreLabel: 'Risk Score', score: '96%', level: 'Critical', color: '#EF4444', icon: MailWarning, reasons: ['Spoofed sender: sec-nse.support@secure-bourse.co', 'AI-generated language pattern with generic personalization', 'Urgency tactics: “verify wallet in 17 minutes”', 'Malicious links detected: login-nse-kYC[.]site'], recommendation: 'Delete Immediately', sample: 'Subject: Mandatory demat KYC update — final notice from NSE compliance' },
  VIDEO: { title: 'VIDEO RESULT', scoreLabel: 'Deepfake Probability', score: '98%', level: 'Manipulated', color: '#EF4444', icon: Video, reasons: ['Face Swap: Detected', 'Lip Sync: Mismatch across 41% of phoneme windows', 'Frame Analysis: GAN compression artifacts', 'Metadata mismatch: synthetic render chain'], recommendation: 'Do not trust.', sample: 'CEO “guaranteed returns” video sent over WhatsApp' },
  VOICE: { title: 'VOICE RESULT', scoreLabel: 'Authenticity', score: '7%', level: 'Synthetic', color: '#FACC15', icon: Mic, reasons: ['Synthetic Voice: Detected', 'Confidence: 97%', 'Breath pattern cloned from short public interview', 'Caller requested urgent fund transfer'], recommendation: 'Hang up and call the official number.', sample: 'Voice note claiming to be your relationship manager' },
  IMAGE: { title: 'IMAGE RESULT', scoreLabel: 'Manipulation Risk', score: '91%', level: 'High', color: '#EF4444', icon: ImageIcon, reasons: ['AI-generated investment certificate', 'Logo boundary artifacts', 'QR code redirects to parked domain', 'Regulatory seal does not match official registry'], recommendation: 'Do not share PAN, OTP, or account details.', sample: 'Fake SEBI certificate circulating on Telegram' },
  PDF: { title: 'PDF RESULT', scoreLabel: 'Verification', score: 'Failed', level: 'Suspicious', color: '#FACC15', icon: FileText, reasons: ['Official Communication: Verification Failed', 'Digital Signature: Missing', 'Issuer certificate not present', 'Embedded link obfuscated with URL shortener'], recommendation: 'Treat as suspicious.', sample: 'Fake account freeze notice with payment request' },
  URL: { title: 'URL RESULT', scoreLabel: 'Website Risk', score: 'High', level: 'Unsafe', color: '#EF4444', icon: LinkIcon, reasons: ['SSL: Invalid', 'Domain Age: 12 Days', 'Typosquatting: Detected', 'Hosted on bulletproof infrastructure'], recommendation: 'Avoid website.', sample: 'https://zerodha-secure-ipo[.]com/login' },
  'SOCIAL MEDIA': { title: 'SOCIAL MEDIA RESULT', scoreLabel: 'Scam Pattern', score: 'Detected', level: 'Coordinated', color: '#EF4444', icon: MessageSquareText, reasons: ['Pump-and-Dump: Detected', 'AI Image: Detected', 'Bot Activity: High', 'Cross-posted across 183 accounts in 9 minutes'], recommendation: 'Ignore investment advice.', sample: 'Viral “insider multibagger” post from bot cluster' },
}

const threatFeed = [
  { t: '16:58', country: 'India', type: 'WhatsApp voice clone', severity: 'Critical' },
  { t: '16:55', country: 'Singapore', type: 'IPO phishing mirror', severity: 'High' },
  { t: '16:51', country: 'UAE', type: 'Deepfake CFO transfer request', severity: 'Critical' },
  { t: '16:48', country: 'United States', type: 'AI-generated SEC filing spoof', severity: 'High' },
  { t: '16:44', country: 'United Kingdom', type: 'Fake wealth advisor profile', severity: 'Medium' },
]
const areaData = [
  { name: 'Jan', fraud: 2100, blocked: 1800 }, { name: 'Feb', fraud: 2600, blocked: 2300 }, { name: 'Mar', fraud: 3100, blocked: 2840 },
  { name: 'Apr', fraud: 3900, blocked: 3650 }, { name: 'May', fraud: 4700, blocked: 4380 }, { name: 'Jun', fraud: 6200, blocked: 5900 },
]
const categoryData = [
  { name: 'Phishing', value: 36 }, { name: 'Deepfake', value: 22 }, { name: 'Voice Clone', value: 18 }, { name: 'Fake URL', value: 14 }, { name: 'Social Pump', value: 10 },
]
const barData = [
  { name: 'IN', attacks: 5200 }, { name: 'US', attacks: 4100 }, { name: 'SG', attacks: 3000 }, { name: 'AE', attacks: 2600 }, { name: 'UK', attacks: 2200 },
]
const lineData = [
  { name: 'Mon', score: 42 }, { name: 'Tue', score: 48 }, { name: 'Wed', score: 63 }, { name: 'Thu', score: 57 }, { name: 'Fri', score: 78 }, { name: 'Sat', score: 71 }, { name: 'Sun', score: 83 },
]

function cn(...classes: (string | false | null | undefined)[]) { return classes.filter(Boolean).join(' ') }

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200"><Sparkles className="h-4 w-4" />{children}</motion.div>
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode, delay?: number, className?: string }) {
  return <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .7, delay, ease: 'easeOut' }} className={className}>{children}</motion.div>
}

function Particles() {
  const dots = useMemo(() => Array.from({ length: 80 }, (_, i) => ({ id: i, x: Math.random() * 100, y: Math.random() * 100, s: Math.random() * 2.5 + .6, d: Math.random() * 5, dur: Math.random() * 6 + 5 })), [])
  return <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-70">
    <div className="absolute inset-0 bg-radial-cyber" />
    <div className="absolute inset-0 grid-bg" />
    {dots.map(dot => <motion.span key={dot.id} className="absolute rounded-full bg-cyan-300" style={{ left: `${dot.x}%`, top: `${dot.y}%`, width: dot.s, height: dot.s }} animate={{ y: [0, -25, 0], opacity: [.15, .8, .15] }} transition={{ duration: dot.dur, delay: dot.d, repeat: Infinity, ease: 'easeInOut' }} />)}
  </div>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const link = (item: string) => `#${item.toLowerCase().replaceAll(' ', '-')}`
  return <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#050816]/65 backdrop-blur-2xl">
    <div className="container-pro flex h-20 items-center justify-between">
      <a href="#home" className="group flex items-center gap-3">
        <div className="relative grid h-11 w-11 place-items-center rounded-2xl bg-blue-500/15 ring-1 ring-blue-400/30 shadow-glow"><ShieldCheck className="h-6 w-6 text-cyan-300" /><span className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-xl transition group-hover:bg-blue-400/30" /></div>
        <div><div className="font-space text-xl font-bold tracking-tight">TrustShield AI</div><div className="text-xs text-gray-400">Financial Fraud Defense</div></div>
      </a>
      <nav className="hidden items-center gap-1 xl:flex">
        {navItems.map(i => <a key={i} href={link(i)} className="rounded-full px-3 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/10 hover:text-white">{i}</a>)}
      </nav>
      <div className="hidden items-center gap-3 lg:flex"><button className="rounded-full px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white">Login</button><a href="#scan-center" className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200">Get Started</a></div>
      <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 xl:hidden">{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-[#050816]/95 xl:hidden"><div className="container-pro grid gap-2 py-4">{navItems.map(i => <a onClick={() => setOpen(false)} key={i} href={link(i)} className="rounded-xl px-4 py-3 text-gray-200 hover:bg-white/10">{i}</a>)}<a href="#scan-center" className="rounded-xl bg-blue-500 px-4 py-3 text-center font-bold">Get Started</a></div></motion.div>}</AnimatePresence>
  </header>
}

function ThreeGlobe() {
  const mountRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!mountRef.current) return
    const el = mountRef.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 1000)
    camera.position.z = 4.2
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(el.clientWidth, el.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const globe = new THREE.Group()
    scene.add(globe)
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.35, 64, 64), new THREE.MeshBasicMaterial({ color: 0x0b1228, transparent: true, opacity: .38, wireframe: true }))
    globe.add(sphere)
    const points: THREE.Vector3[] = []
    for (let i = 0; i < 380; i++) {
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = 2 * Math.PI * Math.random()
      points.push(new THREE.Vector3(1.38 * Math.sin(phi) * Math.cos(theta), 1.38 * Math.sin(phi) * Math.sin(theta), 1.38 * Math.cos(phi)))
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    const material = new THREE.PointsMaterial({ color: 0x67e8f9, size: .014, transparent: true, opacity: .95 })
    globe.add(new THREE.Points(geometry, material))
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: .45 })
    for (let i = 0; i < 16; i++) {
      const curve = new THREE.EllipseCurve(0, 0, 1.6, 1.6, 0, Math.PI * 2)
      const pts = curve.getPoints(90).map(p => new THREE.Vector3(p.x, p.y, 0))
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMaterial)
      line.rotation.x = Math.random() * Math.PI
      line.rotation.y = Math.random() * Math.PI
      globe.add(line)
    }
    const animate = () => { globe.rotation.y += .0028; globe.rotation.x = Math.sin(Date.now() * .0004) * .08; renderer.render(scene, camera); requestAnimationFrame(animate) }
    animate()
    const resize = () => { camera.aspect = el.clientWidth / el.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(el.clientWidth, el.clientHeight) }
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); renderer.dispose(); el.innerHTML = '' }
  }, [])
  return <div ref={mountRef} className="h-[420px] w-full md:h-[560px]" />
}

function Hero() {
  const mouseX = useMotionValue(0), mouseY = useMotionValue(0)
  const sx = useSpring(mouseX, { stiffness: 80, damping: 20 }), sy = useSpring(mouseY, { stiffness: 80, damping: 20 })
  const tx = useTransform(sx, [0, 1], [-18, 18]), ty = useTransform(sy, [0, 1], [-18, 18])
  return <section id="home" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mouseX.set((e.clientX - r.left) / r.width); mouseY.set((e.clientY - r.top) / r.height) }} className="relative z-10 overflow-hidden pt-32 md:pt-40">
    <div className="container-pro grid min-h-[780px] items-center gap-10 lg:grid-cols-[1.02fr_.98fr]">
      <div className="relative z-10">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-100"><span className="h-2 w-2 rounded-full bg-success shadow-[0_0_20px_#22C55E]" /> Protecting Investors from AI-Generated Financial Fraud</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }} className="font-space text-5xl font-bold leading-[1.02] tracking-[-.04em] text-white sm:text-6xl lg:text-7xl">The Future of <span className="text-gradient">Financial Trust</span> Starts Here.</motion.h1>
        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }} className="mt-6 max-w-2xl text-lg leading-8 text-gray-300 md:text-xl">Detect phishing emails, deepfake videos, fake investment websites, AI-generated voice scams and verify official financial communications in real time.</motion.p>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }} className="mt-9 flex flex-col gap-4 sm:flex-row"><a href="#scan-center" className="cyber-button group bg-blue-500 text-white shadow-glow hover:bg-blue-400">Start Scanning <ArrowRight className="ml-2 inline h-4 w-4 transition group-hover:translate-x-1" /></a><a href="#ai-assistant" className="cyber-button border border-white/15 bg-white/5 text-white hover:bg-white/10"><Play className="mr-2 inline h-4 w-4" />Watch Demo</a></motion.div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">{[['8.2M+', 'Scans Completed'], ['98.7%', 'Detection Accuracy'], ['140+', 'Financial Institutions'], ['25K+', 'Daily Threats Blocked']].map((s, i) => <Reveal key={s[1]} delay={.15 * i}><div className="cyber-card p-4"><div className="font-space text-2xl font-bold text-white md:text-3xl">{s[0]}</div><div className="mt-1 text-sm text-gray-400">{s[1]}</div></div></Reveal>)}</div>
      </div>
      <motion.div style={{ x: tx, y: ty }} className="relative min-h-[560px]">
        <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-[110px]" /><ThreeGlobe />
        <FloatingCard className="left-2 top-14" icon={<Radar />} title="Live Fraud Radar" value="25,381 threats blocked" color="cyan" />
        <FloatingCard className="right-0 top-32" icon={<BrainCircuit />} title="Neural Verdict" value="Critical spoof detected" color="red" />
        <FloatingCard className="bottom-24 left-8" icon={<LockKeyhole />} title="Official Channel" value="Signature verified" color="green" />
      </motion.div>
    </div>
  </section>
}

function FloatingCard({ className, icon, title, value, color }: any) {
  const c = color === 'red' ? 'text-red-300 bg-red-400/10 border-red-400/20' : color === 'green' ? 'text-green-300 bg-green-400/10 border-green-400/20' : 'text-cyan-300 bg-cyan-400/10 border-cyan-400/20'
  return <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className={cn('absolute hidden w-64 rounded-2xl border p-4 backdrop-blur-2xl md:block', c, className)}><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">{React.cloneElement(icon, { className: 'h-5 w-5' })}</div><div><div className="text-sm font-semibold text-white">{title}</div><div className="text-xs text-gray-300">{value}</div></div></div></motion.div>
}

function Why() {
  const cards = [
    [MailWarning, 'AI Phishing Detection', 'Classifies spoofed investment emails, urgent language, malicious links and synthetic writing patterns.'],
    [Video, 'Deepfake Video Detection', 'Finds face swaps, lip-sync mismatch, frame artifacts and manipulated CEO announcements.'],
    [Mic, 'Voice Scam Detection', 'Detects cloned relationship managers, synthetic voices and high-pressure transfer requests.'],
    [LinkIcon, 'Website Verification', 'Checks SSL, domain age, typosquatting, hosting reputation and brand impersonation.'],
    [MessageSquareText, 'Social Media Scam Detection', 'Flags bot clusters, pump-and-dump narratives, AI images and coordinated manipulation.'],
    [BadgeCheck, 'Official Communication Verification', 'Validates certificates, hashes and digital signatures for banks, brokers and regulators.'],
  ]
  return <section className="relative z-10 py-24"><div className="container-pro"><SectionLabel>Why TrustShield AI?</SectionLabel><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{cards.map(([Icon, title, desc]: any, i) => <Reveal key={title} delay={i * .05}><div className="cyber-card group h-full p-6"><div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-500/25 to-cyan-400/10 text-cyan-200 ring-1 ring-cyan-300/20 transition group-hover:scale-110"><Icon className="h-7 w-7" /></div><h3 className="font-space text-xl font-bold">✔ {title}</h3><p className="mt-3 leading-7 text-gray-300">{desc}</p></div></Reveal>)}</div></div></section>
}

function ScanCenter() {
  const tabs = Object.keys(scanReports)
  const [tab, setTab] = useState('EMAIL')
  const [state, setState] = useState<'idle' | 'scanning' | 'done'>('idle')
  const [progress, setProgress] = useState(0)
  const report = scanReports[tab]
  const ReportIcon = report.icon
  useEffect(() => { setState('idle'); setProgress(0) }, [tab])
  const start = () => {
    setState('scanning'); setProgress(0)
    const startTime = Date.now()
    const timer = setInterval(() => {
      const p = Math.min(100, Math.round(((Date.now() - startTime) / 4000) * 100))
      setProgress(p)
      if (p >= 100) { clearInterval(timer); setState('done') }
    }, 80)
  }
  return <section id="scan-center" className="relative z-10 py-24"><div className="container-pro"><div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]"><Reveal><SectionLabel>Scan Center</SectionLabel><h2 className="font-space text-4xl font-bold tracking-tight md:text-5xl">Real-time AI fraud analysis for every format.</h2><p className="mt-5 text-lg leading-8 text-gray-300">Upload or paste suspicious financial content. TrustShield runs multi-modal checks, identity intelligence and behavior analysis, then generates an explainable investor-safe verdict.</p><div className="mt-8 flex flex-wrap gap-2">{tabs.map(t => <button key={t} onClick={() => setTab(t)} className={cn('rounded-full border px-4 py-2 text-sm font-bold transition', tab === t ? 'border-cyan-300/40 bg-cyan-300/15 text-cyan-100' : 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10')}>{t}</button>)}</div></Reveal><Reveal delay={0.1}><div className="cyber-card overflow-hidden"><div className="border-b border-white/10 p-5"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-500/15 text-cyan-300"><ReportIcon className="h-6 w-6" /></div><div><div className="font-space text-xl font-bold">{tab} Forensics</div><div className="text-sm text-gray-400">Demo sample: {report.sample}</div></div></div><div className="hidden rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success sm:block">AI Engine Online</div></div></div><div className="grid gap-6 p-5 md:grid-cols-2"><div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-dashed border-cyan-300/25 bg-slate-950/40 p-6"><AnimatePresence mode="wait">{state === 'idle' && <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid h-full place-items-center text-center"><div><UploadCloud className="mx-auto h-14 w-14 text-cyan-300" /><h3 className="mt-5 font-space text-2xl font-bold">Drop suspicious content</h3><p className="mt-3 text-gray-400">Mock upload area accepts {tab.toLowerCase()} evidence for AI inspection.</p><button onClick={start} className="mt-6 rounded-2xl bg-blue-500 px-6 py-3 font-bold shadow-glow hover:bg-blue-400">Start AI Scan</button></div></motion.div>}{state === 'scanning' && <motion.div key="scan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative h-full"><div className="scanline" /><div className="grid h-full place-items-center text-center"><div><div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-cyan-300/30 bg-cyan-300/10 animate-pulseGlow"><BrainCircuit className="h-11 w-11 text-cyan-200" /></div><h3 className="mt-5 font-space text-2xl font-bold">AI is thinking</h3><p className="mt-2 text-gray-400">Analyzing metadata, language, signatures, links and anomaly patterns.</p><div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" style={{ width: `${progress}%` }} /></div><div className="mt-2 text-sm font-bold text-cyan-200">{progress}%</div></div></div></motion.div>}{state === 'done' && <motion.div key="done" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} className="grid h-full place-items-center"><div className="text-center"><ShieldAlert className="mx-auto h-16 w-16" style={{ color: report.color }} /><div className="mt-4 font-space text-2xl font-bold">Threat Report Ready</div><button onClick={start} className="mt-5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10">Run again</button></div></motion.div>}</AnimatePresence></div><div className="rounded-2xl border border-white/10 bg-white/[.03] p-5"><AnimatePresence mode="wait">{state !== 'done' ? <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><div className="h-6 w-36 rounded bg-white/10" /><div className="mt-6 space-y-3">{[1,2,3,4,5].map(i => <div key={i} className="h-12 rounded-xl bg-gradient-to-r from-white/5 via-white/10 to-white/5 bg-[length:200%_100%] animate-shimmer" />)}</div></motion.div> : <motion.div key="report" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}><div className="text-sm font-bold text-gray-400">{report.title}</div><div className="mt-3 flex items-end justify-between"><div><div className="text-sm text-gray-400">{report.scoreLabel}</div><div className="font-space text-5xl font-bold" style={{ color: report.color }}>{report.score}</div></div><span className="rounded-full px-3 py-1 text-sm font-bold" style={{ backgroundColor: `${report.color}22`, color: report.color }}>Threat Level: {report.level}</span></div><div className="mt-6 space-y-3">{report.reasons.map((r: string) => <div key={r} className="flex gap-3 rounded-xl bg-white/5 p-3 text-sm text-gray-200"><TriangleAlert className="mt-.5 h-4 w-4 shrink-0 text-warning" />{r}</div>)}</div><div className="mt-5 rounded-2xl border border-red-400/20 bg-red-400/10 p-4"><div className="text-sm text-gray-400">Recommendation</div><div className="font-space text-xl font-bold text-red-200">{report.recommendation}</div></div></motion.div>}</AnimatePresence></div></div></div></Reveal></div></div></section>
}

function VerifyPage() {
  const [status, setStatus] = useState<'idle' | 'verified' | 'fake'>('idle')
  const verify = () => { setStatus('idle'); setTimeout(() => setStatus(Math.random() > .38 ? 'verified' : 'fake'), 900) }
  const ok = status === 'verified'
  return <section id="verify" className="relative z-10 py-24"><div className="container-pro grid gap-10 lg:grid-cols-2"><Reveal><SectionLabel>Verification Page</SectionLabel><h2 className="font-space text-4xl font-bold md:text-5xl">Cryptographic trust for official financial communication.</h2><p className="mt-5 text-lg leading-8 text-gray-300">Scan a QR, validate an issuer certificate and compare the digital signature hash with our trusted institution graph.</p><button onClick={verify} className="mt-8 rounded-2xl bg-white px-6 py-3 font-bold text-slate-950 hover:bg-cyan-100">Verify Communication</button></Reveal><Reveal delay={0.1}><div className="cyber-card p-6"><div className="mx-auto grid h-72 max-w-sm place-items-center rounded-[2rem] border border-cyan-300/20 bg-slate-950/50 p-6 relative overflow-hidden"><div className="absolute inset-0 aurora opacity-30" /><QrCode className="relative h-40 w-40 text-cyan-200" /><motion.div animate={{ y: [-110, 110] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} className="absolute left-8 right-8 h-1 bg-cyan-300 shadow-[0_0_30px_#06B6D4]" /></div><AnimatePresence mode="wait"><motion.div key={status} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">{status === 'idle' ? <div className="flex items-center gap-3 text-gray-300"><ScanLine className="text-cyan-300" /> Awaiting QR verification...</div> : <><div className="flex items-center justify-between"><div className="flex items-center gap-3">{ok ? <BadgeCheck className="h-9 w-9 text-success" /> : <ShieldAlert className="h-9 w-9 text-danger" />}<div><div className="font-space text-2xl font-bold">{ok ? 'Verified' : 'Fake'}</div><div className="text-sm text-gray-400">TrustShield ledger verdict</div></div></div><span className={cn('rounded-full px-3 py-1 text-sm font-bold', ok ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger')}>{ok ? 'Trusted' : 'Blocked'}</span></div><div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">{[['Issuer', ok ? 'HDFC Securities' : 'Unknown issuer'], ['Timestamp', '2026-07-01 16:59 IST'], ['Certificate', ok ? 'TS-CERT-IN-8821' : 'Not found'], ['Digital Signature', ok ? 'Valid / RSA-4096' : 'Missing'], ['Hash', ok ? 'a8f9...31ce' : 'Mismatch']].map(([k,v]) => <div key={k} className="rounded-xl bg-slate-950/45 p-3"><div className="text-gray-500">{k}</div><div className="font-mono text-gray-200">{v}</div></div>)}</div></>}</motion.div></AnimatePresence></div></Reveal></div></section>
}

function AssistantDemo() {
  const answer = 'This investment email is unsafe. The sender domain was registered 12 days ago, the message uses urgency tactics, the embedded button routes through a masked URL shortener, and the writing style matches AI-generated phishing templates seen in current broker impersonation campaigns. Do not click links or share OTPs. Verify only through your official broker app.'
  const [typed, setTyped] = useState('')
  useEffect(() => { let i = 0; const id = setInterval(() => { setTyped(answer.slice(0, i++)); if (i > answer.length) clearInterval(id) }, 22); return () => clearInterval(id) }, [])
  return <section id="ai-assistant" className="relative z-10 py-24"><div className="container-pro"><Reveal><SectionLabel>AI Assistant</SectionLabel><h2 className="font-space text-4xl font-bold md:text-5xl">Ask TrustShield to explain risk like a security analyst.</h2></Reveal><Reveal delay={0.1}><div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[24px] border border-white/10 bg-[#0F172A]/80 shadow-2xl"><div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div className="flex items-center gap-3"><Bot className="text-cyan-300" /><div className="font-space font-bold">TrustShield AI Assistant</div></div><div className="text-xs text-success">Secure session</div></div><div className="space-y-5 p-5 md:p-8"><div className="ml-auto max-w-xl rounded-2xl bg-blue-500 p-4 font-medium">Is this investment email safe?</div><div className="max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-4 leading-7 text-gray-200"><div className="mb-3 flex items-center gap-2 text-cyan-200"><BrainCircuit className="h-4 w-4" /> Analyzing message, URL, sender and fraud graph...</div>{typed}<span className="ml-1 inline-block h-5 w-2 animate-pulse bg-cyan-300 align-middle" /></div></div><div className="border-t border-white/10 p-4"><div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-gray-400">Paste an email, URL, transcript or screenshot...<ArrowRight className="ml-auto h-4 w-4" /></div></div></div></Reveal></div></section>
}

function ThreatIntel() {
  return <section id="threat-intelligence" className="relative z-10 py-24"><div className="container-pro"><Reveal><SectionLabel>Threat Intelligence Page</SectionLabel><h2 className="font-space text-4xl font-bold md:text-5xl">Global AI fraud command center.</h2></Reveal><div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><Reveal><WorldMap /></Reveal><Reveal delay={0.1}><div className="cyber-card h-full p-5"><div className="mb-4 flex items-center justify-between"><h3 className="font-space text-xl font-bold">Live Threat Feed</h3><RadioTower className="text-cyan-300" /></div><div className="space-y-3">{threatFeed.map(f => <div key={f.t} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="flex items-center justify-between"><span className="font-mono text-sm text-cyan-200">{f.t}</span><span className={cn('rounded-full px-2 py-1 text-xs font-bold', f.severity === 'Critical' ? 'bg-red-400/10 text-red-300' : f.severity === 'High' ? 'bg-yellow-400/10 text-yellow-200' : 'bg-blue-400/10 text-blue-200')}>{f.severity}</span></div><div className="mt-2 font-semibold">{f.type}</div><div className="text-sm text-gray-400">{f.country}</div></div>)}</div></div></Reveal></div><Charts /></div></section>
}

function WorldMap() {
  const lines = [ ['18%','55%','44%','42%'], ['44%','42%','66%','48%'], ['66%','48%','78%','35%'], ['44%','42%','28%','31%'], ['28%','31%','54%','24%'] ]
  return <div className="cyber-card relative min-h-[460px] overflow-hidden p-6"><div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,.16),transparent_62%)]" /><svg viewBox="0 0 1000 520" className="absolute inset-0 h-full w-full opacity-40"><path fill="#1e3a8a" d="M120 200l60-50 110 20 50 80-60 60-120-10-60-50zM390 180l90-70 150 30 70 90-45 110-155 40-120-65zM740 170l90 30 60 90-50 95-120 20-80-85 25-100zM210 380l160-20 85 70-45 65-150-10zM560 380l105-30 110 60-40 80-150 5z" /></svg>{lines.map((l,i) => <motion.div key={i} className="absolute h-px origin-left bg-gradient-to-r from-cyan-300 to-blue-500 shadow-[0_0_20px_#06B6D4]" style={{ left: l[0], top: l[1], width: '180px', rotate: `${(i-2)*18}deg` }} animate={{ opacity: [.15, 1, .15], scaleX: [.2, 1, .2] }} transition={{ duration: 2.2 + i*.25, repeat: Infinity }} />)}<div className="relative z-10 flex h-full min-h-[410px] flex-col justify-between"><div><div className="font-space text-2xl font-bold">Attack Heat Map</div><div className="text-gray-400">Animated attack lines across active scam corridors</div></div><div className="grid max-w-md grid-cols-2 gap-3">{barData.map((c,i) => <div key={c.name} className="rounded-xl bg-white/5 p-3"><div className="text-sm text-gray-400">{c.name}</div><div className="font-space text-2xl font-bold" style={{ color: palette[i%palette.length] }}>{c.attacks.toLocaleString()}</div></div>)}</div></div></div>
}

function ChartCard({ title, children }: { title: string, children: React.ReactNode }) { return <Reveal><div className="cyber-card p-5"><h3 className="mb-4 font-space text-xl font-bold">{title}</h3><div className="h-72">{children}</div></div></Reveal> }
function Charts() {
  return <div id="analytics" className="mt-6 grid gap-6 lg:grid-cols-2"><ChartCard title="Risk Distribution"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categoryData} innerRadius={62} outerRadius={102} dataKey="value" paddingAngle={4}>{categoryData.map((_,i)=><Cell key={i} fill={palette[i]} />)}</Pie><Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12 }} /></PieChart></ResponsiveContainer></ChartCard><ChartCard title="Country-wise Attacks"><ResponsiveContainer width="100%" height="100%"><BarChart data={barData}><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="name" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12 }} /><Bar dataKey="attacks" radius={[8,8,0,0]} fill="#06B6D4" /></BarChart></ResponsiveContainer></ChartCard><ChartCard title="Financial Scam Growth"><ResponsiveContainer width="100%" height="100%"><AreaChart data={areaData}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3B82F6" stopOpacity={.8}/><stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="name" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12 }} /><Area type="monotone" dataKey="fraud" stroke="#3B82F6" fill="url(#g)" /></AreaChart></ResponsiveContainer></ChartCard><ChartCard title="Deepfake Trends"><ResponsiveContainer width="100%" height="100%"><LineChart data={lineData}><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="name" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12 }} /><Line type="monotone" dataKey="score" stroke="#22C55E" strokeWidth={3} dot={{ fill: '#22C55E' }} /></LineChart></ResponsiveContainer></ChartCard></div>
}

function Dashboard() {
  const stats = [[TriangleAlert, "Today's Threats", '25,381', '+18.4%'], [UserCheck, 'Protected Investors', '4.8M', '+42K'], [BadgeCheck, 'Verified Communications', '912K', '+8.2%'], [Video, 'Deepfakes Detected', '12,804', '+31%']]
  return <section id="dashboard" className="relative z-10 py-24"><div className="container-pro"><Reveal><SectionLabel>Dashboard</SectionLabel><h2 className="font-space text-4xl font-bold md:text-5xl">Modern SaaS visibility for fraud operations.</h2></Reveal><div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{stats.map(([Icon,title,value,delta]: any,i) => <Reveal key={title} delay={i*.05}><div className="cyber-card p-5"><div className="flex items-center justify-between"><Icon className="text-cyan-300" /><span className="rounded-full bg-success/10 px-2 py-1 text-xs font-bold text-success">{delta}</span></div><div className="mt-5 text-sm text-gray-400">{title}</div><div className="font-space text-4xl font-bold">{value}</div></div></Reveal>)}</div><div className="mt-6 grid gap-6 lg:grid-cols-[.9fr_1.1fr]"><Reveal><div className="cyber-card p-5"><h3 className="font-space text-xl font-bold">Recent Activity</h3><div className="mt-5 space-y-4">{['Blocked fake Adani Green bond site', 'Verified RBI circular hash', 'Flagged CEO deepfake in treasury chat', 'Detected WhatsApp pump group botnet'].map((x,i) => <div key={x} className="flex items-center gap-3 rounded-xl bg-white/5 p-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-blue-500/15 text-cyan-300">{i+1}</div><span className="text-gray-200">{x}</span></div>)}</div></div></Reveal><Reveal delay={0.1}><div className="cyber-card p-5"><div className="mb-4 flex items-center justify-between"><h3 className="font-space text-xl font-bold">Monthly Analytics</h3><Gauge className="text-cyan-300" /></div><div className="h-80"><ResponsiveContainer width="100%" height="100%"><AreaChart data={areaData}><defs><linearGradient id="blocked" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22C55E" stopOpacity={.75}/><stop offset="95%" stopColor="#22C55E" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="name" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12 }} /><Area type="monotone" dataKey="blocked" stroke="#22C55E" fill="url(#blocked)" /></AreaChart></ResponsiveContainer></div></div></Reveal></div></div></section>
}

function Features() {
  const modules = [
    ['Neural Phishing Engine', 'Transformer classifiers compare language, sender identity, link reputation and investor urgency signals.'],
    ['Deepfake Vision Core', 'Frame-level face analysis, lip sync alignment and artifact heatmaps spot manipulated executives.'],
    ['Voice Authenticity Model', 'Speaker biometrics and acoustic fingerprinting identify synthetic caller patterns.'],
    ['Institution Trust Graph', 'Maps banks, brokers, regulators, domains, certificates and authorized channels.'],
  ]
  return <section id="features" className="relative z-10 py-24"><div className="container-pro"><Reveal><SectionLabel>Features Page</SectionLabel><h2 className="font-space text-4xl font-bold md:text-5xl">Every AI module explained.</h2></Reveal><div className="relative mt-12 space-y-8 before:absolute before:left-6 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-cyan-300 before:to-transparent md:before:left-1/2">{modules.map((m,i) => <Reveal key={m[0]}><div className={cn('relative grid gap-6 md:grid-cols-2', i % 2 === 1 && 'md:[&>*:first-child]:col-start-2')}><div className="cyber-card p-6"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-cyan-300"><Cpu /></div><h3 className="font-space text-2xl font-bold">{m[0]}</h3><p className="mt-3 leading-7 text-gray-300">{m[1]}</p></div><div /></div></Reveal>)}</div></div></section>
}

function Pricing() {
  const plans: [string, string, string, string[]][] = [['Free', 'For individual investors', '$0', ['5 scans/day', 'URL and email analysis', 'Basic QR verification']], ['Professional', 'For advisors and small teams', '$49', ['Unlimited scans', 'Deepfake and voice detection', 'Threat feed and reports']], ['Enterprise', 'For banks, brokers and regulators', 'Custom', ['Institution trust graph', 'SOC dashboard', 'SSO, audit logs and API access']]]
  return <section id="pricing" className="relative z-10 py-24"><div className="container-pro"><Reveal><SectionLabel>Pricing</SectionLabel><h2 className="font-space text-4xl font-bold md:text-5xl">Investor protection that scales.</h2></Reveal><div className="mt-10 grid gap-6 lg:grid-cols-3">{plans.map((p,i) => <Reveal key={p[0]} delay={i*.08}><div className={cn('cyber-card h-full p-7', i===1 && 'bg-blue-500/10')}><div className="text-gray-400">{p[1]}</div><h3 className="mt-2 font-space text-3xl font-bold">{p[0]}</h3><div className="mt-6 font-space text-5xl font-bold">{p[2]}<span className="text-base text-gray-400">{p[2].startsWith('$') ? '/mo' : ''}</span></div><ul className="mt-8 space-y-3">{(p[3] as string[]).map(x => <li key={x} className="flex gap-3 text-gray-200"><Check className="h-5 w-5 text-success" />{x}</li>)}</ul><button className="mt-8 w-full rounded-2xl bg-white px-5 py-3 font-bold text-slate-950 hover:bg-cyan-100">Choose {p[0]}</button></div></Reveal>)}</div></div></section>
}

function AboutFooter() {
  return <><section id="about" className="relative z-10 py-24"><div className="container-pro grid gap-6 md:grid-cols-2 lg:grid-cols-4">{[['Mission','Protect every investor from AI-accelerated financial deception.'], ['Vision','Make verified digital trust a default layer for global finance.'], ['Impact','8.2M scans, 25K daily threats blocked and 140+ institution simulations.'], ['Our Technology','Multi-modal AI, cryptographic verification, threat intelligence and explainability.']].map((x,i) => <Reveal key={x[0]} delay={i*.05}><div className="cyber-card h-full p-6"><h3 className="font-space text-2xl font-bold">{x[0]}</h3><p className="mt-3 leading-7 text-gray-300">{x[1]}</p></div></Reveal>)}</div></section><footer id="contact" className="relative z-10 border-t border-white/10 py-12"><div className="container-pro grid gap-8 lg:grid-cols-[1.2fr_.8fr]"><div><div className="flex items-center gap-3"><ShieldCheck className="text-cyan-300" /><span className="font-space text-2xl font-bold">TrustShield AI</span></div><p className="mt-4 max-w-xl text-gray-400">Protecting Investors from AI-Generated Financial Fraud. Built for hackathon-grade demos and production-grade product storytelling.</p><div className="mt-6 flex gap-3">{['Privacy','Terms','Contact'].map(x => <a key={x} className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/10" href="#">{x}</a>)}</div></div><div className="cyber-card p-5"><h3 className="font-space text-xl font-bold">Security newsletter</h3><p className="mt-2 text-gray-400">Weekly intelligence on phishing, deepfakes and investor protection.</p><div className="mt-4 flex gap-2"><input className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 outline-none focus:border-cyan-300/50" placeholder="security@company.com" /><button className="rounded-xl bg-blue-500 px-5 font-bold">Subscribe</button></div><div className="mt-5 flex gap-3 text-gray-400"><Network /><Globe2 /><WalletCards /><Building2 /></div></div></div></footer></>
}

export default function Page() {
  return <main className="relative overflow-hidden bg-bg font-inter text-white"><Particles /><Navbar /><Hero /><Why /><ScanCenter /><VerifyPage /><AssistantDemo /><ThreatIntel /><Dashboard /><Features /><Pricing /><AboutFooter /></main>
}
