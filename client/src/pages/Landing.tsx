import React from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { motion } from "framer-motion";
import { Sparkles, Image as ImageIcon, Zap, Lock, ChevronRight } from "lucide-react";

export default function Landing() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-xl tracking-tight">PRISM PRO</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>

          <div>
            {isLoading ? (
              <div className="w-24 h-10 bg-white/5 animate-pulse rounded-full" />
            ) : isAuthenticated ? (
              <Link href="/dashboard" className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-all duration-200 border border-white/10">
                Dashboard
              </Link>
            ) : (
              <a href="/api/login" className="px-6 py-2.5 rounded-full bg-gradient-gold hover-glow-gold transition-all duration-200">
                Log In
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 px-6">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" /> V2.0 Now Live
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6">
              Transform Product Photos Into <span className="text-gradient-gold">Premium Visuals.</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Elevate your e-commerce brand with AI-powered studio lighting, luxury backgrounds, and flawless retouching in seconds. No studio required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={isAuthenticated ? "/dashboard" : "/api/login"} className="px-8 py-4 rounded-xl bg-gradient-gold hover-glow-gold flex items-center justify-center gap-2 text-lg transition-all duration-300 hover:-translate-y-1">
                Start Generating <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#demo" className="px-8 py-4 rounded-xl glass-card text-white hover:bg-white/10 flex items-center justify-center gap-2 text-lg transition-all duration-300">
                View Gallery
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-card border-2 border-background flex items-center justify-center overflow-hidden">
                    <img src={`https://images.unsplash.com/photo-${1534528741775 + i}?w=100&h=100&fit=crop`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p>Trusted by 10,000+ brands</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-card p-2">
               {/* landing page hero product showcase */}
               <img 
                 src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80" 
                 alt="Luxury product showcase" 
                 className="w-full rounded-xl object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
               <div className="absolute bottom-6 left-6 right-6">
                 <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
                   <div>
                     <p className="text-white font-medium">Style applied</p>
                     <p className="text-primary text-sm">Black Luxury Studio</p>
                   </div>
                   <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                     <Sparkles className="w-5 h-5 text-primary" />
                   </div>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-black/50 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4">Flawless execution. <br/>Every time.</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">We've trained our models exclusively on high-end commercial photography to ensure your brand always looks premium.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Generate studio-quality images in under 10 seconds. Scale your content creation effortlessly." },
              { icon: ImageIcon, title: "5 Premium Styles", desc: "From 'Marble Premium' to 'Golden Glow', select aesthetics that match your luxury brand identity." },
              { icon: Lock, title: "Brand Kit Integration", desc: "Pro users can upload watermarks and set default color palettes for consistent outputs." }
            ].map((feature, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl hover:bg-white/5 transition-colors group cursor-default">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-gold opacity-10" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-6xl font-display font-bold mb-8">Ready to upgrade your visuals?</h2>
          <a href={isAuthenticated ? "/dashboard" : "/api/login"} className="inline-flex px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            Get Started For Free
          </a>
          <p className="mt-6 text-muted-foreground">3 free generations included • No credit card required</p>
        </div>
      </section>
      
      <footer className="py-8 border-t border-white/10 text-center text-muted-foreground text-sm">
        <p>© 2025 PRISM PRO. All rights reserved.</p>
      </footer>
    </div>
  );
}
