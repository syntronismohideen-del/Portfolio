import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Send, Phone, Mail, MapPin, Linkedin, Calendar } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0, answer: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setCaptcha({ num1, num2, answer: '' });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    if (parseInt(captcha.answer) !== captcha.num1 + captcha.num2) {
      newErrors.captcha = 'Incorrect answer';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:2starunvfx@gmail.com?subject=${subject}&body=${body}`;
    }
  };

  return (
    <section id="contact" className="py-24 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Let's create together.
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Available for freelance opportunities and collaborative projects. Reach out below to start a conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6">Contact Info</h3>
              <div className="space-y-6 text-muted">
                <p className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold"><Phone size={18} /></span> 
                  +91 82489 05173
                </p>
                <p className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold"><Mail size={18} /></span> 
                  2starunvfx@gmail.com
                </p>
                <p className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold"><MapPin size={18} /></span> 
                  Nanguneri, Tirunelveli
                </p>
                <p className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold"><Linkedin size={18} /></span> 
                  TARUN SHANJAY
                </p>
                <p className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold"><Calendar size={18} /></span> 
                  14/08/2002
                </p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-2">
        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface border border-border rounded-3xl p-12 text-center"
          >
            <CheckCircle2 size={48} className="mx-auto text-primary mb-6" />
            <h3 className="text-2xl font-bold text-foreground mb-2">Message Received</h3>
            <p className="text-muted">Thank you for reaching out. I'll get back to you shortly.</p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-surface border border-border rounded-3xl p-8 md:p-12 shadow-sm"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Jane Doe"
                />
                {errors.name && <p className="text-red-500 text-xs mt-2">{errors.name}</p>}
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="jane@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-2">{errors.email}</p>}
              </div>
            </div>

            <div className="mb-8">
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Project Details
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                placeholder="Tell me about your timeline and budget..."
              />
              {errors.message && <p className="text-red-500 text-xs mt-2">{errors.message}</p>}
            </div>

            <div className="mb-10 p-4 bg-background border border-border rounded-xl flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Human Verification
                </label>
                <p className="text-muted text-sm">What is {captcha.num1} + {captcha.num2}?</p>
              </div>
              <div className="w-24">
                <input
                  type="text"
                  value={captcha.answer}
                  onChange={(e) => setCaptcha({ ...captcha, answer: e.target.value })}
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-center text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            {errors.captcha && <p className="text-red-500 text-xs -mt-8 mb-8">{errors.captcha}</p>}

            <button
              type="submit"
              className="w-full bg-primary text-primary-fg rounded-xl py-4 font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
            >
              Send Inquiry
              <Send size={18} />
            </button>
          </motion.form>
        )}
          </div>
        </div>
      </div>
    </section>
  );
}
