import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/testimonials';

const values = [
    {
        title: "Precision",
        description: "Every curve, every component is engineered to the micrometer for absolute acoustic accuracy."
    },
    {
        title: "Acoustics",
        description: "We don't just build speakers. We sculpt soundscapes that immerse you in pure emotion."
    },
    {
        title: "Innovation",
        description: "Pushing the boundaries of what's possible in wireless audio technology."
    }
];

export default function Story() {
    return (
        <section className="w-full bg-[#050505] min-h-screen text-white pt-24 pb-20 overflow-hidden">

            {/* Hero Section */}
            <div className="relative w-full h-[60vh] flex items-center justify-center mb-24">
                <div className="absolute inset-0 overflow-hidden opacity-40">
                    <img src="/story_hero.png" alt="Sound Wave Art" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
                </div>

                <div className="relative z-10 text-center px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600"
                    >
                        DEFINED BY SOUND.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto font-light tracking-wide"
                    >
                        We engineer experiences, not just electronics.
                    </motion.p>
                </div>
            </div>

            {/* Split Section: Narrative */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">The CodeMinds Vison</h2>
                    <p className="text-lg text-white/60 mb-6 leading-relaxed">
                        It started with a simple question: Why does high-end audio have to feel so distant?
                        We set out to bridge the gap between studio-grade fidelity and modern, wireless convenience.
                    </p>
                    <p className="text-lg text-white/60 leading-relaxed">
                        Our team of audio engineers and industrial designers work in harmony to create products that
                        look as distinct as they sound. We believe that technology should fade into the background,
                        leaving nothing but you and your music.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative aspect-video rounded-2xl overflow-hidden border border-white/10"
                >
                    <img src="/story_hero.png" alt="Engineering" className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
                </motion.div>
            </div>

            {/* Values Grid */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 mb-32">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                >
                    Our Core Values
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-cyan-400 mb-4">{value.title}</h3>
                            <p className="text-white/70 leading-relaxed">{value.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Testimonials */}
            <div className="relative w-full py-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/testimonials_bg.png" alt="Studio Background" className="w-full h-full object-cover opacity-20" />
                    <div className="absolute inset-0 bg-[#050505]/80 backdrop-blur-sm" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-16 text-center text-white"
                    >
                        Voices from the Studio
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 p-8 rounded-3xl relative"
                            >
                                <div className="absolute top-8 right-8 text-6xl text-cyan-500/20 font-serif leading-none">"</div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-cyan-500/50">
                                        <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white tracking-wide">{testimonial.name}</h4>
                                        <p className="text-xs text-cyan-400 uppercase tracking-widest">{testimonial.role}</p>
                                    </div>
                                </div>
                                <p className="text-white/80 italic leading-relaxed relative z-10">
                                    {testimonial.quote}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
}
