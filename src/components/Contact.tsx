import { ArrowRight } from 'lucide-react';
import React, { useMemo, useState } from 'react';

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

  return (
    <div className="py-40 bg-brand-light">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          
          <div>
            <h2 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-12">
              DISCUTONS <br /> <span className="text-brand-red">LOGISTIQUE.</span>
            </h2>
            <p className="text-2xl text-gray-500 font-light mb-20 max-w-md">
              Que vous soyez un transporteur ou un commerçant, nos experts sont prêts à optimiser vos flux.
            </p>
            
            <div className="space-y-8">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Notre Bureau</span>
                <p className="text-xl font-bold italic">Bouaké, Côte d'Ivoire</p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Ligne Directe</span>
                <a href="tel:0779019626" className="text-xl font-bold italic hover:text-brand-red transition-colors">0779019626</a>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Email</span>
                <a href="mailto:kkcreservation@gmail.com" className="text-xl font-bold italic hover:text-brand-red transition-colors">kkcreservation@gmail.com</a>
              </div>
            </div>
          </div>

          <form className="space-y-12" onSubmit={handleSubmit}>
            <div className="group border-b border-brand-border focus-within:border-brand-red transition-colors">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-4">Votre Nom Complet</label>
              <input
                type="text"
                placeholder="Jean Kouassi"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full py-4 bg-transparent outline-none text-2xl font-bold placeholder:opacity-20 italic"
              />
            </div>
            
            <div className="group border-b border-brand-border focus-within:border-brand-red transition-colors">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-4">Email de contact</label>
              <input
                type="email"
                placeholder="jean@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-4 bg-transparent outline-none text-2xl font-bold placeholder:opacity-20 italic"
              />
            </div>

            <div className="group border-b border-brand-border focus-within:border-brand-red transition-colors">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-4">Votre Message</label>
              <textarea
                rows={1}
                placeholder="Comment pouvons-nous aider ?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full py-4 bg-transparent outline-none text-2xl font-bold placeholder:opacity-20 italic resize-none"
              ></textarea>
            </div>

            <button type="submit" disabled={!canSubmit} className="flex items-center gap-6 group disabled:opacity-40 disabled:cursor-not-allowed">
              <div className="w-20 h-20 bg-brand-black text-white rounded-full flex items-center justify-center group-hover:bg-brand-red transition-all duration-500">
                <ArrowRight size={32} />
              </div>
              <span className="text-xl font-black uppercase tracking-widest italic">Envoyer</span>
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Contact;
