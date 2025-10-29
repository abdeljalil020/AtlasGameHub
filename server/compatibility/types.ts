// Types for compatibility engine

export interface PCBuild {
  cpu?: BuildComponent;
  gpu?: BuildComponent;
  motherboard?: BuildComponent;
  ram?: BuildComponent[];
  ssd?: BuildComponent[];
  hdd?: BuildComponent[];
  psu?: BuildComponent;
  case?: BuildComponent;
  cooling?: BuildComponent;
}

export interface BuildComponent {
  id: number;
  name: string;
  category: string;
  compatibilityData: CompatibilityData;
  price: number;
}

export interface CompatibilityData {
  // CPU fields
  socket?: string; // e.g., "AM5", "LGA1700"
  tdp?: number; // Thermal Design Power in watts

  // Motherboard fields
  chipset?: string; // e.g., "B650", "Z790"
  cpuSocket?: string;
  ramType?: string; // "DDR4", "DDR5"
  ramSlots?: number;
  maxRamSpeed?: number; // MHz
  m2Slots?: number;
  pcieSlots?: {
    x16?: number;
    x8?: number;
    x4?: number;
    x1?: number;
  };
  formFactor?: string; // "ATX", "mATX", "Mini-ITX"

  // RAM fields
  type?: string; // "DDR4", "DDR5"
  speed?: number; // MHz
  capacity?: number; // GB

  // GPU fields
  length?: number; // mm
  height?: number; // mm (slots)
  powerConnectors?: string; // e.g., "2x 8-pin"
  pcieVersion?: string; // "4.0", "5.0"

  // PSU fields
  wattage?: number;
  efficiency?: string; // "80+ Bronze", "80+ Gold", etc.
  modular?: string; // "Full", "Semi", "Non"
  psuLength?: number; // mm

  // Case fields
  maxGpuLength?: number; // mm
  maxCoolerHeight?: number; // mm
  maxPsuLength?: number; // mm
  supportedMotherboards?: string[]; // ["ATX", "mATX", "Mini-ITX"]

  // Cooling fields
  coolerHeight?: number; // mm
  coolerType?: string; // "Air", "AIO", "Custom Loop"
  radiatorSize?: number; // mm (for AIO)
  compatibleSockets?: string[]; // ["AM5", "LGA1700", etc.]
}

export interface CompatibilityIssue {
  severity: 'error' | 'warning';
  category: string;
  message: string;
  components: string[]; // IDs or names of affected components
  suggestion?: string;
}

export interface CompatibilityResult {
  isCompatible: boolean;
  issues: CompatibilityIssue[];
  powerAnalysis: {
    estimatedWattage: number;
    recommendedPSU: number;
    psuSufficient: boolean;
  };
  warnings: string[];
}
