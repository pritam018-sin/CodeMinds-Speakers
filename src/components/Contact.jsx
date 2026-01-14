import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <section className="relative w-full min-h-screen bg-[#050505] flex items-center justify-center p-6 pt-24 overflow-hidden">

            {/* Background Image & Effects */}
            <div className="absolute inset-0 z-0">
                <img src="/contact_bg.png" alt="Background" className="w-full h-full object-cover opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
            </div>

            <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="p-6"
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter">
                        Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Connect.</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8 max-w-md leading-relaxed">
                        Have a project in mind, a question about our technology, or just want to talk sound?
                        Our team is ready to listen.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-white/80 hover:text-cyan-400 transition-colors cursor-pointer">
                            <span className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                            </span>
                            <span>hello@codeminds.audio</span>
                        </div>
                        <div className="flex items-center gap-4 text-white/80 hover:text-cyan-400 transition-colors cursor-pointer">
                            <span className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                            </span>
                            <span>San Francisco, CA</span>
                        </div>
                    </div>
                </motion.div>

                {/* Form */}
                <motion.form
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
                >
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="group">
                                <label className="block text-xs font-medium text-cyan-400 uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">Name</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all duration-300 placeholder-white/20" placeholder="John Doe" />
                            </div>
                            <div className="group">
                                <label className="block text-xs font-medium text-cyan-400 uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">Email</label>
                                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all duration-300 placeholder-white/20" placeholder="john@example.com" />
                            </div>
                        </div>

                        <div className="group">
                            <label className="block text-xs font-medium text-cyan-400 uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">Subject</label>
                            <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all duration-300 placeholder-white/20" placeholder="Product Inquiry" />
                        </div>

                        <div className="group">
                            <label className="block text-xs font-medium text-cyan-400 uppercase tracking-widest mb-2 group-focus-within:text-white transition-colors">Message</label>
                            <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all duration-300 placeholder-white/20 resize-none" placeholder="Tell us about yourself..."></textarea>
                        </div>

                        <button className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold tracking-widest uppercase rounded-lg hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1">
                            Send Message
                        </button>
                    </div>
                </motion.form>

            </div>
        </section>
    );
}
