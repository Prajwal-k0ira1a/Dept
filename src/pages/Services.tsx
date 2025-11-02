import { motion } from "framer-motion";
import { Wrench, Monitor, Volume2, ClipboardList, Settings } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: "Troubleshooting for Staff and Students",
      description: "Quick diagnosis and resolution of issues impacting daily work and learning",
      color: "hsl(189 94% 43%)",
    },
    {
      icon: Monitor,
      title: "PC Setup",
      description: "Device provisioning, OS installation, drivers, and essential software setup",
      color: "hsl(280 80% 50%)",
    },
    {
      icon: Volume2,
      title: "Sound Setup",
      description: "Audio device configuration for classrooms, events, and meetings",
      color: "hsl(217 91% 60%)",
    },
    {
      icon: ClipboardList,
      title: "Daily Tech Surveys",
      description: "Routine checks to ensure systems, labs, and equipment run smoothly",
      color: "hsl(142 76% 45%)",
    },
    {
      icon: Settings,
      title: "Tech-related Setups",
      description: "Network, peripherals, and application setups tailored to your needs",
      color: "hsl(189 94% 43%)",
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
            Comprehensive IT solutions powered by cutting-edge technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-effect p-8 rounded-xl glow-hover-cyan cursor-pointer group"
            >
              <div
                className="w-16 h-16 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 group-hover:glow-cyan"
                style={{
                  background: `linear-gradient(135deg, ${service.color} 0%, transparent 100%)`,
                  border: `1px solid ${service.color}`,
                }}
              >
                <service.icon className="w-8 h-8" style={{ color: service.color }} />
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              <div
                className="mt-6 h-1 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: service.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
