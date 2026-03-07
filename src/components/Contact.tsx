import { motion } from 'framer-motion';
import React, { useMemo, useState } from 'react';
import { IconMail, IconMapPin, IconMessageSquare, IconPhone, IconSend } from './Icons';

const Contact: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const canSubmit = useMemo(() => {
    return fullName.trim().length > 1 && email.trim().length > 3 && message.trim().length > 5;
  }, [email, fullName, message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Contact KKC Réservation - ${fullName.trim() || 'Nouveau message'}`;
    const body = `Nom: ${fullName}\nEmail: ${email}\n\nMessage:\n${message}`;
    const href = `mailto:kkcreservation@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  const inputClass = "w-full px-5 py-4 rounded-2xl bg-white border border-gray-200 text-navy-500 text-base font-medium placeholder:text-gray-300 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 transition-all";

  return (
    <div className="py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold mb-6 border border-orange-100">
              <IconMessageSquare size={13} /> Contact
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 tracking-tight mb-5">
              Une question ? <span className="text-orange-500">Parlons-en.</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Notre équipe est disponible pour répondre à toutes vos questions sur nos services.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { icon: IconMapPin, label: "Notre bureau", value: "Bouaké, Côte d'Ivoire", href: "#", color: "bg-navy-500/5 text-navy-500 border-navy-100" },
              { icon: IconPhone, label: "Téléphone", value: "07 79 01 96 26", href: "tel:0779019626", color: "bg-orange-50 text-orange-500 border-orange-100" },
              { icon: IconMail, label: "Email", value: "kkcreservation@gmail.com", href: "mailto:kkcreservation@gmail.com", color: "bg-forest-50 text-forest-500 border-forest-100" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-0.5">{item.label}</p>
                  <p className="text-navy-500 font-semibold text-sm group-hover:text-orange-600 transition-colors">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Business hours */}
            <div className="p-5 rounded-2xl bg-navy-500 text-white">
              <p className="text-white/50 text-xs font-medium mb-2 uppercase tracking-wider">Horaires</p>
              <p className="font-semibold text-sm mb-1">Lundi — Samedi</p>
              <p className="text-white/60 text-sm">08h00 — 18h00</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white rounded-3xl border border-gray-100 p-8 lg:p-10 float-shadow"
          >
            <h3 className="font-display font-bold text-navy-500 text-xl mb-6">Envoyez-nous un message</h3>

            <div className="space-y-5 mb-8">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Nom complet</label>
                <input
                  type="text"
                  placeholder="Jean Kouassi"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Email</label>
                <input
                  type="email"
                  placeholder="jean@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Comment pouvons-nous vous aider ?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${inputClass} resize-none`}
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full inline-flex items-center justify-center gap-2.5 gradient-orange text-white py-4 rounded-2xl text-base font-semibold hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              <IconSend size={17} />
              Envoyer le message
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
