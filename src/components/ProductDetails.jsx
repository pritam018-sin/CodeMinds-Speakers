import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';

export default function ProductDetails() {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return (
            <div className="w-full h-screen bg-[#050505] flex items-center justify-center text-white">
                <div className="text-center">
                    <h2 className="text-4xl font-bold mb-4">Product Not Found</h2>
                    <Link to="/products" className="text-cyan-400 hover:text-cyan-300">Return to Collection</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-[#050505] text-white pt-24 pb-12 relative overflow-hidden">
            {/* Background Image & Effects */}
            <div className="absolute inset-0 z-0">
                <img src="/details_bg.png" alt="Background" className="w-full h-full object-cover opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

                {/* Breadcrumb */}
                <Link to="/products" className="inline-flex items-center text-sm text-white/50 hover:text-cyan-400 mb-12 transition-colors group">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Collection
                </Link>

                {/* Hero Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative aspect-square bg-white/5 rounded-3xl border border-white/10 p-12 flex items-center justify-center"
                    >
                        <div className="absolute inset-0 bg-cyan-500/10 rounded-3xl blur-3xl opacity-20" />
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                        />
                    </motion.div>

                    {/* Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-cyan-400 font-medium tracking-widest uppercase mb-4">{product.category}</h2>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">{product.name}</h1>
                        <p className="text-3xl font-semibold mb-8 text-white/90">{product.price}</p>

                        <p className="text-lg text-white/70 leading-relaxed mb-10 border-l-2 border-cyan-500/50 pl-6">
                            {product.description}
                        </p>

                        <button className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-105 transition-all duration-300">
                            Add to Cart
                        </button>
                    </motion.div>
                </div>

                {/* Specifications */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 mb-12"
                >
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                        <span className="w-1 h-8 bg-cyan-500 rounded-full" />
                        Technical Specifications
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {product.specs?.map((spec, index) => (
                            <div key={index} className="flex items-center gap-4 bg-black/20 p-4 rounded-xl">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                                <span className="font-medium text-white/90">{spec}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
