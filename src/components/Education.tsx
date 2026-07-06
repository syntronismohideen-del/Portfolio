import { motion } from 'motion/react';

const EDUCATION_DATA = [
  {
    year: '2024',
    degree: 'Roto & Prep Artist',
    institution: 'iGene VFX school of Tech',
    description: 'Specialized training in rotoscoping and prep artistry for visual effects.',
  },
  {
    year: '2023',
    degree: 'B.com',
    institution: 'Aringar Anna College - Aralvomzhi',
    description: 'Bachelor of Commerce, providing a strong foundation in business and professional practices.',
  },
  {
    year: '2020',
    degree: 'Higher Secondary',
    institution: 'Vivekananda Kendra Vidyalaiya - Valliyur',
    description: 'Completed higher secondary education.',
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Education
          </h2>
          <p className="text-muted text-lg max-w-2xl">
            My academic background forms the foundation of my disciplined approach to visual problem solving.
          </p>
        </motion.div>

        <div className="space-y-12">
          {EDUCATION_DATA.map((item, index) => (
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
                <h3 className="text-xl font-medium text-foreground mb-1">{item.degree}</h3>
                <h4 className="text-muted mb-4">{item.institution}</h4>
                <p className="text-muted leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
