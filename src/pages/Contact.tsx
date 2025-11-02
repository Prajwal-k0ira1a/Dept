import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { QrCode, User, Users, Mail, Phone } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const qrCodes = [
    {
      title: "WhatsApp",
      color: "hsl(142 76% 45%)",
      qrUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://wa.me/1234567890",
    },
    {
      title: "Email",
      color: "hsl(189 94% 43%)",
      qrUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=mailto:support@cybertech.com",
    },
    {
      title: "Website",
      color: "hsl(280 80% 50%)",
      qrUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://cybertech.com",
    },
    {
      title: "Feedback",
      color: "hsl(217 91% 60%)",
      qrUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://cybertech.com/feedback",
    },
  ];

  const head = {
    name: "Head of Department",
    role: "Department Lead",
    email: "head@yourdept.edu",
    phone: "+977-0000000000",
    color: "hsl(189 94% 43%)",
  };

  const teamMembers = [
    {
      name: "Member One",
      role: "IT Support Technician",
      email: "member1@yourdept.edu",
      color: "hsl(280 80% 50%)",
    },
    {
      name: "Member Two",
      role: "Systems Assistant",
      email: "member2@yourdept.edu",
      color: "hsl(217 91% 60%)",
    },
    {
      name: "Member Three",
      role: "Audio/Visual Specialist",
      email: "member3@yourdept.edu",
      color: "hsl(142 76% 45%)",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    toast.success("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Contact <span className="text-primary">Us</span>
          </h1>
          <p className="text-muted-foreground text-xl">
            Get in touch with our support team
          </p>
        </motion.div>

        {/* QR Codes Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            Quick <span className="text-primary">Access</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {qrCodes.map((qr, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className="glass-effect p-6 rounded-xl text-center glow-hover-cyan"
              >
                <div
                  className="w-full aspect-square rounded-lg mb-4 flex items-center justify-center bg-background/50"
                  style={{ border: `2px solid ${qr.color}` }}
                >
                  <QrCode className="w-32 h-32" style={{ color: qr.color }} />
                </div>
                <h3 className="font-bold" style={{ color: qr.color }}>
                  {qr.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-effect p-8 rounded-xl max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">
            Send Us a <span className="text-primary">Message</span>
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <Input
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-background/50 border-primary/20 focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-background/50 border-primary/20 focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <Textarea
                placeholder="How can we help you?"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-background/50 border-primary/20 focus:border-primary resize-none"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full glow-hover-cyan bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Send Message
            </Button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-20 relative"
        >
          <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
            <div className="w-[700px] h-[200px] bg-primary/10 blur-3xl rounded-full" />
          </div>
          <h2 className="text-3xl font-bold mb-8 text-center">
            Head of <span className="text-primary">Department</span>
          </h2>
          <div className="glass-effect p-8 md:p-10 rounded-2xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 border">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center ring-4 ring-primary/20"
              style={{ background: `linear-gradient(135deg, ${head.color} 0%, transparent 100%)`, border: `2px solid ${head.color}` }}
            >
              <User className="w-12 h-12" style={{ color: head.color }} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs tracking-wide uppercase bg-primary/10 text-primary border border-primary/20">Leadership</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-1">{head.name}</h3>
              <p className="text-muted-foreground mb-6">{head.role}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <a href={`mailto:${head.email}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border hover:bg-background/60 transition-colors">
                  <Mail className="w-4 h-4" /> {head.email}
                </a>
                <a href={`tel:${head.phone}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border hover:bg-background/60 transition-colors">
                  <Phone className="w-4 h-4" /> {head.phone}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            Our <span className="text-primary">Team</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i }}
                className="glass-effect p-6 rounded-2xl glow-hover-cyan border hover:-translate-y-1 transition-transform"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center ring-2 ring-primary/20"
                    style={{ background: `linear-gradient(135deg, ${m.color} 0%, transparent 100%)`, border: `1px solid ${m.color}` }}
                  >
                    <Users className="w-6 h-6" style={{ color: m.color }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">{m.name}</h3>
                      <span className="px-2 py-0.5 text-[11px] rounded-full bg-primary/10 text-primary border border-primary/20">{i === 0 ? "Support" : i === 1 ? "Systems" : "A/V"}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">{m.role}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <a href={`mailto:${m.email}`} className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border hover:bg-background/60 transition-colors">
                    <Mail className="w-4 h-4" /> {m.email}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
