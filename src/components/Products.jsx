import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const ProductCard = ({ product, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ y: -10 }}
            className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 overflow-hidden hover:border-cyan-500/30 transition-all duration-500"
        >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Image Container */}
            <div className="relative aspect-square mb-6 overflow-hidden rounded-xl bg-black/20">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col gap-2">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-xs font-medium text-cyan-400 uppercase tracking-wider mb-1">{product.category}</p>
                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-50 transition-colors">{product.name}</h3>
                    </div>
                    <span className="text-lg font-semibold text-white/90">{product.price}</span>
                </div>

                {/* Hover Action */}
                <div className="h-0 opacity-0 group-hover:h-10 group-hover:opacity-100 transition-all duration-300 overflow-hidden mt-2">
                    <Link to={`/product/${product.id}`} className="block w-full">
                        <button className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold rounded-lg hover:from-cyan-400 hover:to-blue-500 transition-colors shadow-lg shadow-cyan-500/20">
                            View Details
                        </button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default function Products() {
    return (
        <section className="relative w-full py-24 px-6 md:px-12 bg-[#050505] overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4"
                        >
                            Our Collection
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-white/60 max-w-md text-lg"
                        >
                            Discover sound engineering masterpieces designed for the audiophile in you.
                        </motion.p>
                    </div>

                    {/* Filter/Sort (Visual only for now) */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex gap-4"
                    >
                        <button className="px-6 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white/10 transition-colors">Latest</button>
                        <button className="px-6 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white/10 transition-colors">Popular</button>
                    </motion.div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
