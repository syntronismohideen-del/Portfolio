import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: 'Brand Identity Concept',
    category: 'Branding & Identity Design',
    image: 'https://plain-apac-prod-public.komododecks.com/202607/06/IopOKrzRyrlUnkjGnlvt/image.jpg',
    size: 'lg:col-span-2 lg:row-span-2',
  },
  {
    id: 2,
    title: 'VFX Reel',
    category: 'Rotoscoping & Prep',
    image: 'https://plain-apac-prod-public.komododecks.com/202607/06/03q0fWa4RurN7kesuMLz/image.jpg',
    size: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 3,
    title: 'Ad Campaign',
    category: 'Advertising Design',
    image: 'https://plain-apac-prod-public.komododecks.com/202607/06/EQtRfoUfEp1GQ0LG5rLh/image.jpg',
    size: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 4,
    title: 'Product Showcase',
    category: 'Product Design',
    image: 'https://plain-apac-prod-public.komododecks.com/202607/06/fpy9xQ3xwW23QWaIB9hw/image.jpg',
    size: 'lg:col-span-1 lg:row-span-2',
  },
  {
    id: 5,
    title: 'Social Media Motion',
    category: 'Motion Graphics',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1500&auto=format&fit=crop',
    size: 'lg:col-span-2 lg:row-span-1',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
              Selected Work
            </h2>
            <p className="text-muted text-lg max-w-xl">
              A curated selection of recent projects highlighting my approach to form, function, and aesthetics.
            </p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 font-medium text-foreground hover:text-muted transition-colors">
            View All Projects
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedImage(project.image)}
              className={`group relative overflow-hidden rounded-2xl bg-surface cursor-pointer ${project.size || ''}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white/80 font-medium text-sm mb-2">{project.category}</p>
                  <h3 className="text-2xl font-display font-bold text-white flex items-center justify-between">
                    {project.title}
                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <a href="#" className="inline-flex items-center gap-2 font-medium text-foreground hover:text-muted transition-colors">
            View All Projects
            <ArrowUpRight size={20} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-sm"
          >
            <button 
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              alt="Expanded view"
              className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
