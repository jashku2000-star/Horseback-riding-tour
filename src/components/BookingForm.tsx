import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Calendar, Users, Map, CheckCircle2 } from 'lucide-react';
import { Translation } from '../translations';

interface BookingFormProps {
  t: Translation['booking'];
  tours: Translation['tours']['items'];
}

export default function BookingForm({ t, tours }: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 rounded-[32px] text-center shadow-xl border border-khaki/10"
      >
        <div className="w-20 h-20 bg-khaki/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-khaki" />
        </div>
        <h3 className="text-3xl text-brown mb-4 font-serif">Success</h3>
        <p className="text-olive mb-0">{t.success}</p>
      </motion.div>
    );
  }

  return (
    <section id="booking" className="section-padding bg-sand">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-khaki uppercase tracking-widest font-bold text-xs mb-4 block">
            Reserve Your Journey
          </span>
          <h2 className="text-4xl md:text-5xl text-brown leading-tight">
            {t.title}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-brown/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-olive ml-2">{t.name}</label>
              <input
                required
                type="text"
                className="w-full bg-warm-white border border-brown/10 rounded-2xl px-6 py-4 outline-none focus:border-khaki transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-olive ml-2">{t.phone}</label>
              <input
                required
                type="tel"
                className="w-full bg-warm-white border border-brown/10 rounded-2xl px-6 py-4 outline-none focus:border-khaki transition-colors"
                placeholder="+996 555 123 456"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-olive ml-2 flex items-center gap-2">
                <Calendar className="w-3 h-3" /> {t.date}
              </label>
              <input
                required
                type="date"
                className="w-full bg-warm-white border border-brown/10 rounded-2xl px-6 py-4 outline-none focus:border-khaki transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-olive ml-2 flex items-center gap-2">
                <Users className="w-3 h-3" /> {t.people}
              </label>
              <select className="w-full bg-warm-white border border-brown/10 rounded-2xl px-6 py-4 outline-none focus:border-khaki transition-colors appearance-none">
                <option>1-2</option>
                <option>3-5</option>
                <option>6-10</option>
                <option>10+</option>
              </select>
            </div>
          </div>

          <div className="mb-10 space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-olive ml-2 flex items-center gap-2">
              <Map className="w-3 h-3" /> {t.route}
            </label>
            <select className="w-full bg-warm-white border border-brown/10 rounded-2xl px-6 py-4 outline-none focus:border-khaki transition-colors appearance-none">
              {tours.map(tour => (
                <option key={tour.id}>{tour.name}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-brown hover:bg-khaki text-white py-6 rounded-2xl transition-all duration-300 font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-4 group"
          >
            {t.submit}
            <Send className="w-4 h-4 transition-transform group-hover:translate-x-2 group-hover:-translate-y-1" />
          </button>
        </form>
      </div>
    </section>
  );
}
