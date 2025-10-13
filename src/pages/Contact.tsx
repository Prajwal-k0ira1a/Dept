import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { QrCode } from "lucide-react";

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
      </div>
    </div>
  );
};

export default Contact;
