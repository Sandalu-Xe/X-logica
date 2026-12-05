import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, User, MessageSquare, ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { itemVariants } from '../lib/animations';

interface ContactFormProps {
  title?: React.ReactNode;
  subtitle?: string;
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm({
  title = <>Ready to Build <br /> Something Great?</>,
  subtitle = "Let's discuss your next project and how Xlogica can help you scale your business with premium web & AI solutions.",
}: ContactFormProps) {
  const [mode, setMode] = useState<'contact' | 'consultation'>('contact');
  const location = useLocation();
  useEffect(() => {
    if (location.hash === '#contact') setMode('contact');
    if (location.hash === '#consultation') {
      setMode('consultation');
      document.getElementById('contact')?.scrollIntoView();
    }
  }, [location.pathname, location.hash]);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    if (mode === 'consultation') {
      const date = (form.elements.namedItem('date') as HTMLInputElement).value;
      const time = (form.elements.namedItem('time') as HTMLInputElement).value;
      const timezone = (form.elements.namedItem('timezone') as HTMLInputElement).value;
      data.message = `Consultation request\nPreferred date: ${date}\nPreferred time: ${time}\nTime zone: ${timezone}\n\nProject details:\n${data.message}`;
    }

    try {
      // Normalize API URL to handle trailing slashes and ensure it points to the correct server
      let API_URL = import.meta.env.VITE_API_URL || 'https://x-logica-server.onrender.com';
      if (API_URL.endsWith('/')) {
        API_URL = API_URL.slice(0, -1);
      }

      const response = await axios.post(`${API_URL}/api/contact`, data, {
        timeout: 60000, // 60s timeout to handle Render cold starts
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.data && response.data.success) {
        setStatus('success');
        formRef.current?.reset();
      } else {
        setStatus('error');
        setErrorMsg(response.data.message || 'Something went wrong. Please try again.');
      }
    } catch (err: any) {
      setStatus('error');
      console.error('Contact Form Error:', err);

      if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
        setErrorMsg('Request timed out. The server may be starting up — please try again in a moment.');
      } else if (err.response) {
        // Server responded with an error
        setErrorMsg(err.response.data?.message || `Server error: ${err.response.status}`);
      } else {
        setErrorMsg(`Network error: ${err.message}. Please check your connection.`);
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
      <div>
        <motion.span 
          variants={itemVariants} 
          className="text-2xl md:text-3xl font-hand text-accent-blue mb-2 md:mb-4 block"
        >
          Contact Us
        </motion.span>
        <h2 className="text-3xl md:text-6xl font-bold tracking-tight text-white mb-4 md:mb-8 leading-tight">
          {title}
        </h2>
        <p className="text-base md:text-lg text-gray-400 mb-6 md:mb-10 leading-relaxed max-w-md">{subtitle}</p>
        <div className="flex flex-row items-center gap-3 relative">
          <button type="button" onClick={() => { setMode('contact'); setStatus('idle'); }} aria-pressed={mode === 'contact'} className={`flex-1 sm:flex-none px-4 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 group ${mode === 'contact' ? 'bg-white text-premium-black' : 'bg-transparent text-white border border-white/20 hover:bg-white/5'}`}>
            Contact Us <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button type="button" onClick={() => { setMode('consultation'); setStatus('idle'); }} aria-pressed={mode === 'consultation'} className={`flex-1 sm:flex-none px-4 sm:px-8 py-3 sm:py-4 text-sm sm:text-base rounded-xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 ${mode === 'consultation' ? 'bg-white text-premium-black' : 'bg-transparent text-white border border-white/20 hover:bg-white/5'}`}>
            Book a Consultation
          </button>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 0.7, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-16 left-0 font-hand text-3xl text-white -rotate-6 hidden md:block"
          >
            Let's build something great.
          </motion.div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-md border border-white/10 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[32px]">
        <div className="flex gap-2 mb-6" role="group" aria-label="Choose enquiry type">
          <button type="button" aria-pressed={mode === 'contact'} onClick={() => { setMode('contact'); setStatus('idle'); }} className={`px-4 py-2 rounded-lg text-sm font-semibold ${mode === 'contact' ? 'bg-accent-blue text-white' : 'text-gray-300 hover:bg-white/10'}`}>Contact</button>
          <button type="button" aria-pressed={mode === 'consultation'} onClick={() => { setMode('consultation'); setStatus('idle'); }} className={`px-4 py-2 rounded-lg text-sm font-semibold ${mode === 'consultation' ? 'bg-accent-blue text-white' : 'text-gray-300 hover:bg-white/10'}`}>Consultation</button>
        </div>
        {mode === 'consultation' && status !== 'success' && <p className="text-sm text-gray-400 mb-5">Suggest a time and we’ll confirm availability by email.</p>}
        {status === 'success' ? (
          <div className="flex flex-col items-center justify-center py-10 text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
              <CheckCircle2 size={32} className="text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
            <p className="text-gray-400 max-w-xs">
              Thanks for reaching out. We'll get back to you at <strong className="text-white">info.xlogica@gmail.com</strong> very soon.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-4 text-sm text-accent-blue underline underline-offset-2 hover:text-blue-400 transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <label htmlFor="contact-name" className="text-sm font-bold text-gray-300 flex items-center gap-2">
                <User size={16} /> Full Name
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                required
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-accent-blue transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-email" className="text-sm font-bold text-gray-300 flex items-center gap-2">
                <Mail size={16} /> Email Address
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                required
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-accent-blue transition-colors"
              />
            </div>

            {mode === 'consultation' && <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-2 text-sm font-bold text-gray-300 block">Preferred date<input type="date" name="date" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white [color-scheme:dark]" /></label>
                <label className="space-y-2 text-sm font-bold text-gray-300 block">Preferred time<input type="time" name="time" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white [color-scheme:dark]" /></label>
              </div>
              <label className="space-y-2 text-sm font-bold text-gray-300 block">Time zone<input name="timezone" required defaultValue={Intl.DateTimeFormat().resolvedOptions().timeZone || ''} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white" /></label>
            </>}

            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-bold text-gray-300 flex items-center gap-2">
                <MessageSquare size={16} /> Message
              </label>
              <textarea
                rows={3}
                id="contact-message"
                name="message"
                required
                placeholder="Tell us about your project..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-accent-blue transition-colors resize-none"
              />
            </div>

            {status === 'error' && (
              <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-accent-blue text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-accent-blue/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Sending…
                </>
              ) : (
                mode === 'consultation' ? 'Send Consultation Request' : 'Send Message'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
