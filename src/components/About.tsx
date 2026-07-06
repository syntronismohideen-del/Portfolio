import { motion } from 'motion/react';
import { 
  PenTool, MonitorPlay, Video, Fingerprint, Camera, 
  Scissors, Layers, Clapperboard, Box, Pen, Headphones, Plane, Radiation
} from 'lucide-react';

const SKILLS = [
  { name: 'Graphic Design', icon: PenTool },
  { name: 'Advertising Design', icon: MonitorPlay },
  { name: 'Video Editing', icon: Video },
  { name: 'Branding & Identity Design', icon: Fingerprint },
  { name: 'Photography', icon: Camera },
  { name: 'Rotoscoping', icon: Scissors },
  { name: 'Pre-Compositing', icon: Layers },
  { name: 'Motion Graphics', icon: Clapperboard },
  { name: 'Product Design', icon: Box },
];

const HOBBIES = [
  { name: 'Photography', icon: Camera },
  { name: 'Sketching', icon: Pen },
  { name: 'Listening Music', icon: Headphones },
  { name: 'Traveling', icon: Plane },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface relative group border-4 border-primary/20">
              <img
                src="https://plain-apac-prod-public.komododecks.com/202607/06/nQwQHRYzX2UmPkqFeaGH/image.png"
                alt="Portrait of Tarun Shanjay"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Dedicated to branding & identity design.
            </h2>
            <div className="space-y-6 text-muted text-lg">
              <p>
                I'm a passionate and dedicated designer with a keen interest in branding, logo design, and identity design.
              </p>
              <p>
                Recently, I completed a three-month internship where I honed my skills and gained practical experience in the industry, having the opportunity to work on various projects and handle different types of shot activities under production.
              </p>
            </div>

            <div className="mt-12">
              <h3 className="font-medium text-foreground text-sm uppercase tracking-wider mb-4">
                Software
              </h3>
              <div className="flex flex-wrap gap-4 mb-10">
                {[
                  { id: 'ps', label: 'Ps' },
                  { id: 'ai', label: 'Ai' },
                  { id: 'nuke', icon: Radiation },
                  { id: 'si', label: 'Si' },
                  { id: 'ae', label: 'Ae' },
                  { id: 'pr', label: 'Pr' },
                ].map((software) => (
                  <span
                    key={software.id}
                    className="w-14 h-14 flex items-center justify-center font-bold text-2xl rounded-2xl bg-foreground text-primary shadow-lg hover:scale-110 transition-transform cursor-default"
                    title={software.id.toUpperCase()}
                  >
                    {software.icon ? <software.icon size={28} /> : software.label}
                  </span>
                ))}
              </div>

              <h3 className="font-medium text-foreground text-sm uppercase tracking-wider mb-4">
                Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <span
                      key={skill.name}
                      className="flex items-center gap-2 px-4 py-2 border border-border rounded-full text-sm text-muted bg-surface hover:text-primary hover:border-primary/50 transition-colors"
                    >
                      <Icon size={16} />
                      {skill.name}
                    </span>
                  );
                })}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div>
                  <h3 className="font-medium text-foreground text-sm uppercase tracking-wider mb-4">
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {['Tamil', 'English'].map(lang => (
                      <span key={lang} className="text-muted">{lang}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm uppercase tracking-wider mb-4">
                    Hobbies
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {HOBBIES.map(hobby => {
                      const Icon = hobby.icon;
                      return (
                        <span key={hobby.name} className="flex items-center gap-2 px-4 py-2 border border-border rounded-full text-sm text-muted bg-surface hover:text-primary hover:border-primary/50 transition-colors">
                          <Icon size={16} />
                          {hobby.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
