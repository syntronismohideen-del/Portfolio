import { motion } from 'motion/react';

const EXPERIENCE_DATA = [
  {
    year: 'DEC 2024 - PRESENT',
    role: 'Senior Graphics Designer',
    company: 'Syntronics System',
    description: 'Leading visual design initiatives, creating compelling graphics for marketing campaigns, maintaining brand consistency across digital and print media, and collaborating with cross-functional teams to deliver high-quality design assets.',
  },
  {
    year: '2024 (3 months)',
    role: 'Roto & Prep Artist Intern',
    company: 'iGene Media solution',
    description: 'Handled all types of shots and activities under the production environment, honing my rotoscoping and prep skills on real-world VFX projects.',
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-surface/50 border-y border-border">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Experience
          </h2>
          <p className="text-muted text-lg max-w-2xl">
            A track record of delivering impactful design solutions across various industries and mediums.
          </p>
        </motion.div>

        <div className="space-y-12">
          {EXPERIENCE_DATA.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-4 md:gap-12 pb-12 border-b border-border last:border-0"
            >
              <div className="text-sm font-mono text-muted pt-1">
                {item.year}
              </div>
              <div>
                <h3 className="text-xl font-medium text-foreground mb-1">{item.role}</h3>
                <h4 className={`text-muted ${item.description ? 'mb-4' : 'mb-0'}`}>{item.company}</h4>
                {item.description && <p className="text-muted leading-relaxed">{item.description}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
