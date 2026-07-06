import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden bg-primary text-primary-fg">
      {/* Huge Background Text */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none z-0 overflow-hidden pr-6 md:pr-12">
        <h1 className="text-[15vw] lg:text-[12vw] font-display font-bold leading-[0.8] text-right text-primary-fg/10 whitespace-nowrap pt-20">
          VFX ARTIST<br/>
          AND<br/>
          GRAPHIC<br/>
          DESIGNER
        </h1>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-left max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-medium mb-1 text-primary-fg/80"
          >
            I'm
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] uppercase"
          >
            TARUN<br />
            SHANJAY S L
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl mb-12 leading-relaxed font-medium text-primary-fg/90"
          >
            I'm a passionate and dedicated designer with a keen interest in branding, logo design, and identity design. Recently, I completed a three-month internship, where I honed my skills and gained practical experience in the industry. During my internship, I had the opportunity to work on various projects.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-start gap-4"
          >
            <a
              href="#work"
              className="group flex items-center gap-2 bg-primary-fg text-primary px-8 py-4 rounded-full font-bold transition-transform hover:scale-105 active:scale-95 shadow-xl"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 bg-transparent border-2 border-primary-fg text-primary-fg px-8 py-4 rounded-full font-bold hover:bg-primary-fg hover:text-primary transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.7, delay: 0.2 }}
           className="relative hidden lg:block h-[80vh]"
        >
          {/* Portrait matching the reference image layout */}
          <div className="absolute bottom-0 right-0 w-full h-[160%] flex items-end justify-center pointer-events-none">
            <img 
               src="https://plain-apac-prod-public.komododecks.com/202607/06/gkFUXzzdh2wV0xGacAzO/image.png"
               alt="Tarun Shanjay S L"
               className="w-full max-w-[680px] h-auto object-cover object-bottom filter drop-shadow-2xl pointer-events-auto"
               style={{
                 maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)',
                 WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)'
               }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
