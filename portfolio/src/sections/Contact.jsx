import { motion } from "framer-motion";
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
    <section id="contact" className="relative py-12 px-6 bg-[#fdf4ff] overflow-hidden">
      
      {/* Background Blobs */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-purple-100 rounded-full blur-[120px] opacity-50 -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-pink-100 rounded-full blur-[120px] opacity-50 -z-10" />

      <div className="mx-auto max-w-6xl">
        
        {/* SMART & MODERN HEADER */}
        <div className="relative mb-20 flex flex-col items-center text-center">
          {/* Floating Badge */}
          

          {/* Main Title with Animated Underline */}
          <div className="relative inline-block">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight text-gray-900">
              Contact<span className="text-purple-600">.</span>
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 bg-gradient-to-r from-purple-600/40 to-transparent rounded-full"
            />
          </div>

        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* LEFT: INFO TILES */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            {contactInfo.map((item, i) => (
              <motion.a
                key={i}
                href={item.href || "#"}
                whileHover={{ y: -5 }}
                className="flex items-center gap-5 p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all group"
              >
                <div className={`p-4 bg-gradient-to-br ${item.color} rounded-2xl text-white shadow-md group-hover:rotate-3 transition-transform`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">{item.label}</p>
                  <p className="text-base font-bold text-gray-800">{item.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Social Links Bar */}
            <div className="flex items-center justify-between p-6 bg-gray-900 rounded-[2rem] text-white">
               <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Follow Me</span>
               <div className="flex gap-3">
                  <a href="https://github.com/Awokeatanaw" target="_blank" rel="noreferrer" className="p-3 bg-gray-800 rounded-xl hover:bg-purple-600 transition-colors">
                    <Github size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/awoke-atanaw-6671a9360" target="_blank" rel="noreferrer" className="p-3 bg-gray-800 rounded-xl hover:bg-blue-600 transition-colors">
                    <Linkedin size={20} />
                  </a>
               </div>
            </div>
          </motion.div>

          {/* RIGHT: SMART FORM */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white rounded-[2.5rem] shadow-xl p-8 md:p-12 border border-gray-100"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-900 ml-2 uppercase tracking-tighter">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="awoke At"
                    className="w-full px-6 py-4 rounded-xl bg-gray-50 border-none focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-900 ml-2 uppercase tracking-tighter">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="awe@example.com"
                    className="w-full px-6 py-4 rounded-xl bg-gray-50 border-none focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-900 ml-2 uppercase tracking-tighter">Your Message</label>
                <textarea
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 rounded-xl bg-gray-50 border-none resize-none focus:ring-4 focus:ring-purple-100 transition-all outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-5 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:bg-purple-600 transition-all flex items-center justify-center gap-3 group disabled:opacity-70"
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
          </motion.div>

        </div>
      </div>
    </section>
  );
}