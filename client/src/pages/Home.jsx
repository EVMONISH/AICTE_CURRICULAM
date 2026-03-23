import React, { useState } from 'react';
import { BookMarked, Share2, Award, Users, ArrowRight, Github, Linkedin, Mail, Terminal, Calendar, MessageSquare, Star, Send, Rocket, ShieldCheck, X, Briefcase, GraduationCap, Building2, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

// Data for Trending Disciplines
const trendingData = [
    {
        id: 1,
        title: "Computer Science",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1740&auto=format&fit=crop",
        desc: "AI, Machine Learning, and Cloud Computing standards.",
        modules: ["Data Structures & Algo", "Artificial Intelligence", "Cloud Architecture", "Cybersecurity Essentials", "Full Stack Dev"]
    },
    {
        id: 2,
        title: "Electronics & Comm.",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1740&auto=format&fit=crop",
        desc: "IoT, VLSI, and Embedded Systems curriculum.",
        modules: ["Digital Signal Processing", "Microcontrollers", "VLSI Design", "IoT Systems", "Communication Networks"]
    },
    {
        id: 3,
        title: "Mechanical Eng.",
        image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=2070&auto=format&fit=crop",
        desc: "Robotics, CAD/CAM, and Thermodynamics.",
        modules: ["Thermodynamics", "Fluid Mechanics", "Robotics & Automation", "CAD/CAM", "Material Science"]
    },
    {
        id: 4,
        title: "MBA / Management",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1632&auto=format&fit=crop",
        desc: "Strategic Leadership, Finance, and Marketing.",
        modules: ["Financial Management", "Marketing Strategy", "HR Management", "Business Analytics", "Entrepreneurship"]
    },
    {
        id: 5,
        title: "Pharmacy",
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2069&auto=format&fit=crop",
        desc: "Clinical Research, drug safety, and formulation.",
        modules: ["Pharmaceutics", "Pharmacology", "Medicinal Chemistry", "Clinical Research", "Drug Regulation"]
    },
    {
        id: 6,
        title: "Architecture",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1631&auto=format&fit=crop",
        desc: "Sustainable Design, Urban Planning, and Smart Cities.",
        modules: ["Architectural Design", "Urban Planning", "Building Materials", "Sustainable Architecture", "Landscape Design"]
    }
];

// Data for Testimonials
const testimonials = [
    {
        quote: "We prioritize hiring graduates who have followed this AICTE model curriculum. They are project-ready from day one.",
        author: "Sarah Jenkins",
        role: "Head of Talent, Google India",
        logo: "google"
    },
    {
        quote: "This platform successfully bridged the gap between industry needs and academic delivery. A game changer.",
        author: "Dr. R. Sharma",
        role: "Dean, IIT Delhi",
        logo: "academic"
    },
    {
        quote: "The alignment between this curriculum and current industry standards is remarkable. It saves us months of training time.",
        author: "Rajesh Kumar",
        role: "CTO, Microsoft India",
        logo: "microsoft"
    },
    {
        quote: "The ease of collaboration has reduced our curriculum revision cycle by 6 months. Highly efficient.",
        author: "Prof. A. Verma",
        role: "HOD, NIT Trichy",
        logo: "academic"
    },
    {
        quote: "Mechanical engineers from this program have superior practical knowledge. Highly recommended.",
        author: "Vikram Singh",
        role: "HR Head, Tata Motors",
        logo: "tata"
    },
    {
        quote: "Finally, a centralized repository that actually makes credit transfer seamless for our students.",
        author: "S. Gupta",
        role: "Director, BITS Pilani",
        logo: "academic"
    }
];

const Home = () => {
    // State for Modal
    const [activeModal, setActiveModal] = useState(null);

    const openModal = (item) => setActiveModal(item);
    const closeModal = () => setActiveModal(null);

    return (
        <div className="bg-slate-50 overflow-x-hidden">
            {/* --- Hero Section --- */}
            <div className="relative isolate overflow-hidden">
                <div className="absolute inset-0 z-0 bg-slate-900">
                    <img
                        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop"
                        alt=""
                        className="h-full w-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-indigo-900/80 mix-blend-multiply"></div>
                </div>

                <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left animate-fade-in-up">
                        <div className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-semibold text-indigo-300 ring-1 ring-inset ring-indigo-500/20 mb-6 backdrop-blur-sm">
                            <span className="flex h-2 w-2 rounded-full bg-indigo-400 mr-2 animate-pulse"></span>
                            AICTE Approved Platform
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl drop-shadow-lg">
                            Shaping the Future <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300">
                                of Technical Education
                            </span>
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-slate-200 drop-shadow-md max-w-xl">
                            A unified platform for institutes to design, collaborate, and implement world-class curricula. Empowering educators to build standards that matter.
                        </p>
                        <div className="mt-10 flex items-center justify-center lg:justify-start gap-x-6">
                            <Link
                                to="/curricula"
                                className="rounded-full bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500 hover:scale-105 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                            >
                                Explore Curricula
                            </Link>
                            <Link to="/register" className="text-sm font-semibold leading-6 text-white group flex items-center">
                                Join Network <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent z-10"></div>
            </div>

            {/* --- Stats Section --- */}
            <div className="relative -mt-16 z-20 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-lg grid-cols-1 gap-6 sm:grid-cols-3 lg:max-w-none">
                    {[
                        { label: 'Institutes', value: '500+', icon: Users },
                        { label: 'Curricula', value: '12k+', icon: BookMarked },
                        { label: 'Students', value: '1.2M+', icon: Award },
                    ].map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 backdrop-blur-sm transform hover:-translate-y-1 transition-transform duration-300">
                            <stat.icon className="h-8 w-8 text-indigo-600 mb-2" />
                            <dt className="text-sm font-medium leading-6 text-slate-500">{stat.label}</dt>
                            <dd className="order-first text-3xl font-bold tracking-tight text-slate-900">{stat.value}</dd>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- Trending Disciplines Showcase --- */}
            <div className="py-24 sm:py-32 bg-slate-50" id="trending">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-base font-semibold leading-7 text-indigo-600">Trending Disciplines</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Explore Popular Curricula
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {trendingData.map((item) => (
                            <div key={item.id} className="group relative h-96 overflow-hidden rounded-3xl shadow-lg cursor-pointer transform hover:scale-[1.02] transition-transform duration-300 bg-slate-900">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/40 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-8 w-full">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-4">
                                            {item.desc}
                                        </p>
                                        <button
                                            onClick={() => openModal(item)}
                                            className="flex items-center gap-2 text-indigo-400 font-semibold group-hover:text-indigo-300"
                                        >
                                            View Modules <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Student Benefits Section --- */}
            <div className="py-24 bg-white overflow-hidden">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-base font-semibold leading-7 text-indigo-600">Student First</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Why Students Love This Platform
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { title: "Seamless Credit Transfer", desc: "Start at one institute, finish at another. Your credits travel with you via the Academic Bank of Credits.", icon: GraduationCap },
                            { title: "Industry Recognition", desc: "Curricula designed by experts ensuring you are job-ready from day one.", icon: Briefcase },
                            { title: "Global Standards", desc: "Benchmarked against top international universities for world-class education.", icon: Globe },
                        ].map((benefit, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-2xl bg-indigo-50/50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-indigo-100">
                                <div className="h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                                    <benefit.icon className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Global Partners Ticker --- */}
            <div className="py-16 bg-slate-900 border-t border-slate-800">
                <p className="text-center text-slate-500 font-semibold mb-10 text-sm uppercase tracking-wider">Trusted by Industry Leaders</p>
                <div className="relative flex overflow-x-hidden group">
                    <div className="py-2 animate-marquee whitespace-nowrap flex gap-20 px-8 items-center">
                        {[
                            <GoogleLogo key="g1" />, <MicrosoftLogo key="m1" />, <IBMLogo key="i1" />, <TataLogo key="t1" />, <AmazonLogo key="a1" />, <InfosysLogo key="in1" />
                        ].map((logo, i) => (
                            <div key={i} className="opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-pointer">{logo}</div>
                        ))}
                        {[
                            <GoogleLogo key="g2" />, <MicrosoftLogo key="m2" />, <IBMLogo key="i2" />, <TataLogo key="t2" />, <AmazonLogo key="a2" />, <InfosysLogo key="in2" />
                        ].map((logo, i) => (
                            <div key={`dup-${i}`} className="opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-pointer">{logo}</div>
                        ))}
                        {[
                            <GoogleLogo key="g3" />, <MicrosoftLogo key="m3" />, <IBMLogo key="i3" />, <TataLogo key="t3" />, <AmazonLogo key="a3" />, <InfosysLogo key="in3" />
                        ].map((logo, i) => (
                            <div key={`dup-${i}`} className="opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-pointer">{logo}</div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Process Timeline Section --- */}
            <div className="bg-slate-900 py-24 sm:py-32 relative overflow-hidden border-t border-slate-800">
                <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
                <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-base font-semibold leading-7 text-indigo-400">Workflow</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            From Draft to National Standard
                        </p>
                    </div>

                    <div className="relative">
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-indigo-500/20 via-indigo-500 to-indigo-500/20 -translate-y-1/2 z-0"></div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                            {[
                                { title: 'Register', icon: ShieldCheck, desc: 'Verify Institute ID' },
                                { title: 'Desgin', icon: Rocket, desc: 'Create Curriculum' },
                                { title: 'Review', icon: Calendar, desc: 'Peer Assessment' },
                                { title: 'Publish', icon: Globe, desc: 'Global Access' },
                            ].map((step, idx) => (
                                <div key={idx} className="flex flex-col items-center text-center group">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-indigo-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_-10px_rgba(79,70,229,0.3)] group-hover:scale-110 group-hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] transition-all duration-300">
                                        <step.icon className="w-8 h-8 text-indigo-400 group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                    <p className="text-slate-400 text-sm">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Testimonials Section (Endorsed by Leaders) --- */}
            <div className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-base font-semibold leading-7 text-indigo-600">Industry Voices</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            What Experts Are Saying
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {testimonials.map((item, idx) => (
                            <div key={idx} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm relative hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
                                <div>
                                    <Quote className="w-8 h-8 text-indigo-200 mb-4" />
                                    <p className="text-slate-700 mb-6 relative z-10 italic text-sm">
                                        "{item.quote}"
                                    </p>
                                </div>
                                <div className="flex items-center gap-3 mt-auto">
                                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 shrink-0">
                                        {item.author.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">{item.author}</div>
                                        <div className="text-xs text-slate-500">{item.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Developer Corner --- */}
            <div className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute right-0 top-0 -mr-40 -mt-40 h-[500px] w-[500px] rounded-full bg-indigo-50 blur-3xl"></div>
                    <div className="absolute left-0 bottom-0 -ml-40 -mb-40 h-[500px] w-[500px] rounded-full bg-cyan-50 blur-3xl"></div>
                </div>

                <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl">
                        <div className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-2xl ring-1 ring-white/10">
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

                            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-12 items-center">
                                <div>
                                    <div className="inline-flex items-center rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-300 mb-6 border border-indigo-500/30">
                                        <Terminal className="w-3 h-3 mr-2" />
                                        Developer Corner
                                    </div>
                                    <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
                                        Crafted with Precision
                                    </h2>
                                    <p className="text-slate-400 mb-8 text-lg">
                                        "Technology is best when it brings people together. I build scalable apps that solve real-world problems."
                                    </p>

                                    <div className="flex gap-4">
                                        <a href="https://github.com/bhashkar017" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10 group">
                                            <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                        </a>
                                        <a href="https://www.linkedin.com/in/bhashkar-anand-a21569284/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10 group">
                                            <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                        </a>
                                        <a href="mailto:anandbhashkar2005@gmail.com" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10 group">
                                            <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                        </a>
                                    </div>
                                </div>

                                <div className="relative lg:text-right">
                                    <div className="inline-block relative">
                                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-30 blur-lg"></div>
                                        <div className="relative bg-slate-800/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10 text-center lg:text-left">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-[2px]">
                                                    <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center text-xl font-bold text-white">
                                                        BA
                                                    </div>
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-bold text-white">Bhashkar Anand</h3>
                                                    <p className="text-indigo-400 text-sm font-mono">Full Stack Developer</p>
                                                </div>
                                            </div>

                                            <div className="font-handwriting text-4xl text-white/80 rotate-[-4deg] mt-6 font-cursive">
                                                Bhashkar
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MODAL (POPUP) --- */}
            {activeModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-6 relative shadow-2xl animate-fade-in-up">
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                                <img src={activeModal.image} alt={activeModal.title} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">{activeModal.title}</h3>
                                <p className="text-slate-500 text-sm">{activeModal.desc}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-sm font-bold text-indigo-600 uppercase tracking-wider">Core Modules</h4>
                            <div className="grid gap-3">
                                {activeModal.modules.map((mod, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                        <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
                                        <span className="text-slate-700 font-medium">{mod}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={closeModal}
                            className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-indigo-200"
                        >
                            Close Details
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- Sub-Components (Logos, Icons) ---

const Globe = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
);

// SVG Logos for Partners
const GoogleLogo = () => (
    <svg height="30" viewBox="0 0 24 24" fill="currentColor" className="text-white hover:text-[#4285F4] transition-colors">
        <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" />
    </svg>
);

const MicrosoftLogo = () => (
    <svg height="30" viewBox="0 0 24 24" fill="currentColor" className="text-white hover:text-[#00A4EF] transition-colors">
        <path d="M0 0h11.377v11.372H0zM12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zM12.623 12.623H24V24H12.623z" />
    </svg>
);

const IBMLogo = () => (
    <svg height="30" viewBox="0 0 100 40" fill="currentColor" className="text-white hover:text-[#0530ad] transition-colors translate-y-2">
        <text x="0" y="30" className="font-sans font-bold text-4xl tracking-tighter">IBM</text>
    </svg>
);

const TataLogo = () => (
    <svg height="30" viewBox="0 0 100 40" fill="currentColor" className="text-white hover:text-[#3C91FF] transition-colors translate-y-2">
        <text x="0" y="30" className="font-sans font-bold text-3xl tracking-wide">TATA</text>
    </svg>
);

const AmazonLogo = () => (
    <svg height="30" viewBox="0 0 140 40" fill="currentColor" className="text-white hover:text-[#FF9900] transition-colors translate-y-2">
        <text x="0" y="30" className="font-sans font-bold text-3xl italic">amazon</text>
    </svg>
);

const InfosysLogo = () => (
    <svg height="30" viewBox="0 0 120 40" fill="currentColor" className="text-white hover:text-[#007CC3] transition-colors translate-y-2">
        <text x="0" y="30" className="font-mono font-bold text-3xl">Infosys</text>
    </svg>
);

export default Home;
