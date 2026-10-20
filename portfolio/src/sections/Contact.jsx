import { motion as Motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, Send, Loader2, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

export default function Contact() {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          toast.success("Message sent successfully!");
          formRef.current.reset();
        },
        (error) => {
          console.error(error);
          toast.error("Failed to send message. Try again.");
        }
      )
      .finally(() => {
        setIsSending(false);
      });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "awokeatanaw12@gmail.com",
      href: "mailto:awokeatanaw12@gmail.com",
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+251 948 860 288",
      href: "tel:+251948860288",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Addis Ababa, Ethiopia",
      color: "from-blue-500 to-cyan-500",
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--bg-primary)] px-6 py-16 transition-colors duration-300 md:py-20">
      
      {/* Background Blobs */}
      <div className="absolute -right-20 top-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-300/15 opacity-50 blur-[120px] dark:bg-indigo-500/10" />
      <div className="absolute -left-20 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-cyan-300/15 opacity-50 blur-[120px] dark:bg-cyan-400/10" />

      <div className="mx-auto max-w-6xl">
        
        {/* SMART & MODERN HEADER */}
        <div className="relative mb-20 flex flex-col items-center text-center">
          {/* Floating Badge */}
          

          {/* Main Title with Animated Underline */}
          <div className="relative inline-block">
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Contact<span className="text-indigo-600 dark:text-indigo-400">.</span>
            </h2>
            <Motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 rounded-full bg-gradient-to-r from-indigo-600/40 to-transparent"
            />
          </div>

        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* LEFT: INFO TILES */}
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            {contactInfo.map((item, i) => (
              <Motion.a
                key={i}
                href={item.href || "#"}
                whileHover={{ y: -5 }}
                className="card-surface flex items-center gap-5 rounded-[2rem] p-6 group"
              >
                <div className={`p-4 bg-gradient-to-br ${item.color} rounded-2xl text-white shadow-md group-hover:rotate-3 transition-transform`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="mb-0.5 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="text-base font-bold text-slate-800 dark:text-slate-100">{item.value}</p>
                </div>
              </Motion.a>
            ))}

            {/* Social Links Bar */}
            <div className="flex items-center justify-between rounded-[2rem] bg-slate-900 p-6 text-white dark:bg-slate-800">
               <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Follow Me</span>
               <div className="flex gap-3">
                  <a href="https://github.com/Awokeatanaw" target="_blank" rel="noreferrer" className="rounded-xl bg-slate-800 p-3 transition-colors hover:bg-indigo-600 dark:bg-slate-700">
                    <Github size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/awoke-atanaw-6671a9360" target="_blank" rel="noreferrer" className="rounded-xl bg-slate-800 p-3 transition-colors hover:bg-sky-600 dark:bg-slate-700">
                    <Linkedin size={20} />
                  </a>
               </div>
            </div>
          </Motion.div>

          {/* RIGHT: SMART FORM */}
          <Motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-surface lg:col-span-7 rounded-[2.5rem] p-8 md:p-12"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="ml-2 text-xs font-bold uppercase tracking-tighter text-slate-900 dark:text-slate-100">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="awoke At"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="ml-2 text-xs font-bold uppercase tracking-tighter text-slate-900 dark:text-slate-100">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="awe@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="ml-2 text-xs font-bold uppercase tracking-tighter text-slate-900 dark:text-slate-100">Your Message</label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about your project..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-slate-900 py-5 font-bold text-white shadow-lg transition-all hover:bg-indigo-600 disabled:opacity-70 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                {isSending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </Motion.div>

        </div>
      </div>
    </section>
  );
}