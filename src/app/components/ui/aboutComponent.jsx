"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import {
    Ship,
    Anchor,
    MapPin,
    Globe,
    Package,
    Clock,
    Building2,
    Award,
    Users,
    Calendar,
    CheckCircle,
    Sparkles,
    Star,
    ArrowRight,
    Zap,
    TrendingUp,
} from "lucide-react";
import { motion, useScroll, useTransform, useInView, useSpring } from "framer-motion";

export default function AboutUsSection() {
    const [isVisible, setIsVisible] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const sectionRef = useRef(null);
    const statsRef = useRef(null);
    const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
    const isStatsInView = useInView(statsRef, { once: false, amount: 0.3 });

    // Parallax effect
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);
    const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 10]);
    const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -10]);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
    };

    // Memoize services to prevent unnecessary re-renders
    const services = useMemo(() => [
        {
            icon: <Ship className="w-6 h-6" />,
            secondaryIcon: <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-[#A9BBC8]" />,
            title: "Ocean Freight",
            description:
                "Reliable ocean freight services with global coverage. We ensure your cargo reaches its destination safely and on time with our extensive network of shipping partners.",
            position: "left",
        },
        {
            icon: <Package className="w-6 h-6" />,
            secondaryIcon: <CheckCircle className="w-4 h-4 absolute -top-1 -right-1 text-[#A9BBC8]" />,
            title: "Cargo Handling",
            description:
                "Professional cargo handling with state-of-the-art equipment and trained personnel. We handle everything from loading to unloading with precision and care.",
            position: "left",
        },
        {
            icon: <Globe className="w-6 h-6" />,
            secondaryIcon: <Star className="w-4 h-4 absolute -top-1 -right-1 text-[#A9BBC8]" />,
            title: "Global Logistics",
            description:
                "Comprehensive global logistics solutions tailored to your specific needs. We navigate complex international regulations so you don't have to.",
            position: "left",
        },
        {
            icon: <MapPin className="w-6 h-6" />,
            secondaryIcon: <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-[#A9BBC8]" />,
            title: "Port Services",
            description:
                "Efficient port services including docking, loading, and customs clearance. We minimize delays and maximize efficiency at every port of call.",
            position: "right",
        },
        {
            icon: <Clock className="w-6 h-6" />,
            secondaryIcon: <CheckCircle className="w-4 h-4 absolute -top-1 -right-1 text-[#A9BBC8]" />,
            title: "Timely Delivery",
            description:
                "Commitment to timely delivery with real-time tracking and updates. We understand that your schedule depends on our punctuality.",
            position: "right",
        },
        {
            icon: <Anchor className="w-6 h-6" />,
            secondaryIcon: <Star className="w-4 h-4 absolute -top-1 -right-1 text-[#A9BBC8]" />,
            title: "Marine Operations",
            description:
                "Expert marine operations with a focus on safety and environmental responsibility. Our experienced crew ensures smooth sailing in all conditions.",
            position: "right",
        },
    ], []);

    // Memoize stats to prevent unnecessary re-renders
    const stats = useMemo(() => [
        { icon: <Award />, value: 250, label: "Vessels Operated", suffix: "+" },
        { icon: <Users />, value: 3500, label: "Satisfied Clients", suffix: "+" },
        { icon: <Calendar />, value: 15, label: "Years Experience", suffix: "+" },
        { icon: <TrendingUp />, value: 99, label: "On-Time Delivery", suffix: "%" },
    ], []);

    // Preload the image
    useEffect(() => {
        const img = new Image();
        img.src = "/img/about/main-image.png";
        img.onload = () => setImageLoaded(true);
    }, []);

    return (
        <section
            id="about-section"
            ref={sectionRef}
            className="w-full py-24 px-4 bg-gradient-to-b from-[#F2F2EB] to-[#F8F8F2] text-[#202e44] overflow-hidden relative"
        >
            {/* Reduced decorative background elements for better performance */}
            <motion.div
                className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#0066CC]/5 blur-xl"
                style={{ y: y1, rotate: rotate1 }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#0066CC]/5 blur-xl"
                style={{ y: y2, rotate: rotate2 }}
            />

            <motion.div
                className="container mx-auto max-w-6xl relative z-10"
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={containerVariants}
            >
                <motion.div className="flex flex-col items-center mb-6" variants={itemVariants}>
                    <motion.span
                        className="text-[#0066CC] font-medium mb-2 flex items-center gap-2"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Zap className="w-4 h-4" />
                        NAVIGATING YOUR SUCCESS
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-light mb-4 text-center" style={{fontFamily: "Bruno Ace SC"}}>Global Shipping Experts</h2>
                    <motion.div
                        className="w-24 h-1 bg-[#0066CC]"
                        initial={{ width: 0 }}
                        animate={{ width: 96 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    />
                </motion.div>

                <motion.p className="text-center max-w-2xl mx-auto mb-16 text-[#202e44]/80" variants={itemVariants}>
                    We are a leading global shipping company with decades of experience in maritime transport and logistics. 
                    Our commitment to excellence, safety, and reliability has made us the preferred choice for businesses worldwide.
                </motion.p>

                {/* Services & Center Image */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    <div className="space-y-16">
                        {services
                            .filter((s) => s.position === "left")
                            .map((s, i) => (
                                <ServiceItem key={i} {...s} variants={itemVariants} delay={i * 0.2} direction="left" />
                            ))}
                    </div>

                    {/* Center Image */}
                    <div className="flex justify-center items-center order-first md:order-none mb-8 md:mb-0">
                        <motion.div className="relative h-[200px] w-full max-w-xs" variants={itemVariants}>
                            {imageLoaded ? (
                                
                                    <img
                                        src="/img/about/main-image.png"
                                        alt="Cargo Ship at Sea"
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                            ) : (
                                <div className="w-full h-64 bg-gray-200 animate-pulse rounded-md"></div>
                            )}
                        </motion.div>
                    </div>

                    <div className="space-y-16">
                        {services
                            .filter((s) => s.position === "right")
                            .map((s, i) => (
                                <ServiceItem key={i} {...s} variants={itemVariants} delay={i * 0.2} direction="right" />
                            ))}
                    </div>
                </div>

                {/* Stats Section */}
                <motion.div
                    ref={statsRef}
                    className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                    initial="hidden"
                    animate={isStatsInView ? "visible" : "hidden"}
                    variants={containerVariants}
                >
                    {stats.map((stat, i) => (
                        <StatCounter key={i} {...stat} delay={i * 0.1} />
                    ))}
                </motion.div>

                
            </motion.div>
        </section>
    );
}

function ServiceItem({ icon, secondaryIcon, title, description, variants, delay, direction }) {
    return (
        <motion.div
            className="flex flex-col group"
            variants={variants}
            transition={{ delay }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
        >
            <motion.div
                className="flex items-center gap-3 mb-3"
                initial={{ x: direction === "left" ? -20 : 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: delay + 0.2 }}
            >
                <motion.div
                    className="text-[#0066CC] bg-[#0066CC]/10 p-3 rounded-lg transition-colors duration-300 group-hover:bg-[#0066CC]/20 relative"
                    whileHover={{ rotate: [0, -5, 5, 0], transition: { duration: 0.4 } }}
                >
                    {icon}
                    {secondaryIcon}
                </motion.div>
                <h3 className="text-xl font-medium text-[#202e44] group-hover:text-[#0066CC] transition-colors duration-300">
                    {title}
                </h3>
            </motion.div>
            <motion.p
                className="text-sm text-[#202e44]/80 leading-relaxed pl-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: delay + 0.4 }}
            >
                {description}
            </motion.p>
            <motion.div className="mt-3 pl-12 flex items-center text-[#0066CC] text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="flex items-center gap-1">
                    Learn more <ArrowRight className="w-3 h-3" />
                </span>
            </motion.div>
        </motion.div>
    );
}

function StatCounter({ icon, value, label, suffix, delay }) {
    const countRef = useRef(null);
    const isInView = useInView(countRef, { once: true });
    const [hasAnimated, setHasAnimated] = useState(false);
    const springValue = useSpring(0, { stiffness: 50, damping: 10 });
    const displayValue = useTransform(springValue, (latest) => Math.floor(latest));

    useEffect(() => {
        if (isInView && !hasAnimated) {
            springValue.set(value);
            setHasAnimated(true);
        }
    }, [isInView, value, springValue, hasAnimated]);

    return (
        <motion.div
            className="bg-white/50 backdrop-blur-sm p-6 rounded-xl flex flex-col items-center text-center group hover:bg-white transition-colors duration-300"
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
            }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
        >
            <motion.div
                className="w-14 h-14 rounded-full bg-[#202e44]/5 flex items-center justify-center mb-4 text-[#0066CC] group-hover:bg-[#0066CC]/10 transition-colors duration-300"
                whileHover={{ rotate: 180, transition: { duration: 0.5 } }}
            >
                {icon}
            </motion.div>
            <motion.div ref={countRef} className="text-3xl font-bold text-[#202e44] flex items-center">
                <motion.span>{displayValue}</motion.span>
                <span>{suffix}</span>
            </motion.div>
            <p className="text-[#202e44]/70 text-sm mt-1">{label}</p>
            <motion.div className="w-10 h-0.5 bg-[#0066CC] mt-3 group-hover:w-16 transition-all duration-300" />
        </motion.div>
    );
}