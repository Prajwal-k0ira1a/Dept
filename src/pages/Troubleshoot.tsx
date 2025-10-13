import { motion } from "framer-motion";
import { useState } from "react";
import { Wifi, HardDrive, Monitor, Printer, Keyboard, Mouse } from "lucide-react";

const Troubleshoot = () => {
  const [selectedIssue, setSelectedIssue] = useState<number | null>(null);

  const issues = [
    {
      icon: Wifi,
      title: "Internet Connection",
      problem: "No internet or slow connection",
      solutions: [
        "Restart your router by unplugging for 30 seconds",
        "Check if other devices can connect",
        "Run Windows Network Troubleshooter",
        "Update network adapter drivers",
      ],
    },
    {
      icon: HardDrive,
      title: "Storage Issues",
      problem: "Low disk space or slow performance",
      solutions: [
        "Delete temporary files using Disk Cleanup",
        "Uninstall unused applications",
        "Move files to external storage",
        "Empty Recycle Bin",
      ],
    },
    {
      icon: Monitor,
      title: "Display Problems",
      problem: "Screen flickering or no display",
      solutions: [
        "Check cable connections",
        "Update graphics drivers",
        "Adjust refresh rate in display settings",
        "Try a different monitor cable",
      ],
    },
    {
      icon: Printer,
      title: "Printer Issues",
      problem: "Printer not responding or printing",
      solutions: [
        "Restart the printer and computer",
        "Check ink/toner levels",
        "Clear print queue",
        "Reinstall printer drivers",
      ],
    },
    {
      icon: Keyboard,
      title: "Keyboard Malfunction",
      problem: "Keys not working properly",
      solutions: [
        "Check USB/Bluetooth connection",
        "Clean keyboard from debris",
        "Test keyboard on another device",
        "Update keyboard drivers",
      ],
    },
    {
      icon: Mouse,
      title: "Mouse Problems",
      problem: "Cursor jumping or not moving",
      solutions: [
        "Clean mouse sensor",
        "Check battery (wireless mouse)",
        "Try different USB port",
        "Adjust pointer speed in settings",
      ],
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
            Easy <span className="text-primary">Troubleshoots</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
            Quick fixes for common technical issues
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {issues.map((issue, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-xl overflow-hidden glow-hover-cyan cursor-pointer"
              onClick={() => setSelectedIssue(selectedIssue === index ? null : index)}
            >
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <issue.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{issue.title}</h3>
                    <p className="text-sm text-muted-foreground">{issue.problem}</p>
                  </div>
                </div>

                <motion.div
                  initial={false}
                  animate={{
                    height: selectedIssue === index ? "auto" : 0,
                    opacity: selectedIssue === index ? 1 : 0,
                  }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-primary/20">
                    <p className="text-sm font-semibold mb-2 text-primary">Solutions:</p>
                    <ul className="space-y-2">
                      {issue.solutions.map((solution, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary mt-1">•</span>
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                <div className="mt-4 text-center">
                  <span className="text-xs text-primary">
                    {selectedIssue === index ? "Click to collapse" : "Click to expand"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Troubleshoot;
