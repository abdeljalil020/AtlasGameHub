import ConfiguratorPanel from "../ConfiguratorPanel";
import { Cpu, Computer, HardDrive, Fan, Zap, Box } from "lucide-react";

export default function ConfiguratorPanelExample() {
  const parts = [
    {
      id: "cpu",
      category: "Processor (CPU)",
      icon: Cpu,
      selectedPart: { name: "AMD Ryzen 7 5800X", price: 42000 },
    },
    {
      id: "gpu",
      category: "Graphics Card (GPU)",
      icon: Computer,
      selectedPart: { name: "RTX 4070", price: 125000 },
      locked: true,
    },
    {
      id: "ram",
      category: "Memory (RAM)",
      icon: HardDrive,
    },
    {
      id: "storage",
      category: "Storage (SSD)",
      icon: HardDrive,
      selectedPart: { name: "Samsung 970 EVO 1TB", price: 18000 },
    },
    {
      id: "psu",
      category: "Power Supply (PSU)",
      icon: Zap,
    },
    {
      id: "case",
      category: "Case",
      icon: Box,
    },
  ];

  return (
    <div className="p-8 max-w-2xl">
      <ConfiguratorPanel
        mode="advanced"
        parts={parts}
        totalPrice={185000}
        powerDraw={425}
        maxPower={650}
        compatibilityIssues={[]}
      />
    </div>
  );
}
