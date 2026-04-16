import { useState } from "react";
import { Send } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { ref, isInView } = useInView();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast({ title: "Please enter a valid email", variant: "destructive" });
      return;
    }
    setSending(true);
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:nowtechdev@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setSending(false);
    setForm({ name: "", email: "", message: "" });
    toast({ title: "Message sent!", description: "Your email client should open shortly." });
  };

  return (
    <section id="contact" className="py-24">
      <div className="section-container max-w-2xl" ref={ref}>
        <h2
          className={`text-3xl font-bold mb-2 text-center transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-primary">04.</span> Get In Touch
        </h2>
        <div className="w-16 h-0.5 bg-primary/40 mb-6 mx-auto" />
        <p
          className={`text-muted-foreground text-center mb-10 transition-all duration-700 delay-100 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Have a project in mind or just want to say hello? Feel free to reach out!
        </p>

        <form
          onSubmit={handleSubmit}
          className={`glass rounded-2xl p-8 space-y-5 transition-all duration-700 delay-200 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <label htmlFor="name" className="text-sm text-muted-foreground mb-1 block">
              Name
            </label>
            <input
              id="name"
              type="text"
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm text-muted-foreground mb-1 block">
              Email
            </label>
            <input
              id="email"
              type="email"
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="text-sm text-muted-foreground mb-1 block">
              Message
            </label>
            <textarea
              id="message"
              maxLength={1000}
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
              placeholder="Tell me about your project..."
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 disabled:opacity-50"
          >
            {sending ? "Sending..." : "Send Message"}
            <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
