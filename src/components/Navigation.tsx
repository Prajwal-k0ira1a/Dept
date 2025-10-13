import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Wrench, HelpCircle, Mail, Ticket } from "lucide-react";

const Navigation = () => {
  const navItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/services", label: "Services", icon: Wrench },
    { to: "/troubleshoot", label: "Troubleshoot", icon: HelpCircle },
    { to: "/contact", label: "Contact", icon: Mail },
    { to: "/ticket", label: "Ticket", icon: Ticket },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-primary/20"
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-bold gradient-tech bg-clip-text text-transparent"
          >
          </motion.div> */}

          <span className="text-primary">TECH</span>
          
          <div className="flex gap-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-primary/20 text-primary glow-cyan"
                        : "text-foreground hover:text-primary hover:bg-primary/10"
                    }`
                  }
                >
                  <item.icon className="w-4 h-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </NavLink>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
