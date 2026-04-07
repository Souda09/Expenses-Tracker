// import { CheckCircle2, Code2, ShieldCheck, Zap, Github, Globe, Smartphone } from 'lucide-react';

// const About = () => {
//   const features = [
//     { title: "Secure Auth", desc: "Powered by Supabase JWT authentication.", icon: <ShieldCheck className="text-emerald-500" /> },
//     { title: "Real-time Sync", desc: "Your data updates instantly across devices.", icon: <Zap className="text-amber-500" /> },
//     { title: "State Management", desc: "Built with Redux Toolkit for efficiency.", icon: <Code2 className="text-indigo-500" /> },
//     { title: "Responsive UI", desc: "Seamless experience on mobile and desktop.", icon: <Smartphone className="text-blue-500" /> },
//   ];

//   const techStack = ["React.js", "Redux Toolkit", "Supabase", "Tailwind CSS", "Lucide Icons", "Vite"];

//   return (
//     <div className="min-h-screen bg-slate-50 py-12 px-6">
//       <div className="max-w-4xl mx-auto">
        
//         {/* --- HERO SECTION --- */}
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
//             Master Your <span className="text-indigo-600">Finances</span>
//           </h1>
//           <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
//             ExpensePro is a high-performance personal finance tracker designed to help you 
//             manage your daily spending with precision and ease. 
//           </p>
//         </div>

//         {/* --- FEATURES GRID --- */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
//           {features.map((f, i) => (
//             <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
//               <div className="p-3 bg-slate-50 rounded-2xl">
//                 {f.icon}
//               </div>
//               <div>
//                 <h3 className="font-bold text-slate-800">{f.title}</h3>
//                 <p className="text-sm text-slate-500 mt-1">{f.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* --- TECH STACK SECTION --- */}
//         <div className="bg-indigo-600 rounded-[3rem] p-10 text-center text-white mb-20 relative overflow-hidden">
//           <h2 className="text-2xl font-bold mb-8 relative z-10">Built With Modern Tech Stack</h2>
//           <div className="flex flex-wrap justify-center gap-3 relative z-10">
//             {techStack.map((tech, i) => (
//               <span key={i} className="px-5 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium border border-white/20">
//                 {tech}
//               </span>
//             ))}
//           </div>
//           {/* Decorative Background Elements */}
//           <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
//         </div>

//         {/* --- DEVELOPER SECTION --- */}
//         <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-8">
//           <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-lg">
//             SB
//           </div>
//           <div className="flex-1 text-center md:text-left">
//             <h3 className="text-xl font-bold text-slate-900">Developed by Souda Bibi</h3>
//             <p className="text-slate-500 text-sm mt-2 mb-4">
//               Full-Stack Developer & Computer Science Student. Passionate about building clean, 
//               scalable, and user-centric web applications.
//             </p>
//             <div className="flex justify-center md:justify-start gap-4">
//               <button className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
//                 <Github size={18} /> GitHub
//               </button>
//               <button className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
//                 <Globe size={18} /> Portfolio
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* --- MISSION STATEMENT --- */}
//         <div className="text-center mt-20">
//           <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
//             <CheckCircle2 size={14} /> Our Mission
//           </div>
//           <p className="text-slate-400 text-sm italic">
//             "To provide users with the tools they need to achieve financial freedom 
//             through transparent and effortless expense management."
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default About;