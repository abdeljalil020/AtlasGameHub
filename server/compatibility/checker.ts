import type { PCBuild, CompatibilityResult, CompatibilityIssue } from './types';

export class CompatibilityChecker {
  private issues: CompatibilityIssue[] = [];
  private warnings: string[] = [];

  check(build: PCBuild): CompatibilityResult {
    this.issues = [];
    this.warnings = [];

    // Run all compatibility checks
    this.checkCpuMotherboardSocket(build);
    this.checkRamCompatibility(build);
    this.checkGpuCaseSize(build);
    this.checkCoolerHeight(build);
    this.checkPsuLength(build);
    this.checkMotherboardFormFactor(build);
    this.checkPcieCompatibility(build);

    // Calculate power requirements
    const powerAnalysis = this.calculatePowerRequirements(build);

    // Determine overall compatibility
    const hasErrors = this.issues.some(issue => issue.severity === 'error');
    const isCompatible = !hasErrors && powerAnalysis.psuSufficient;

    return {
      isCompatible,
      issues: this.issues,
      powerAnalysis,
      warnings: this.warnings,
    };
  }

  private checkCpuMotherboardSocket(build: PCBuild): void {
    if (!build.cpu || !build.motherboard) return;

    const cpuSocket = build.cpu.compatibilityData.socket;
    const moboSocket = build.motherboard.compatibilityData.cpuSocket;

    if (cpuSocket && moboSocket && cpuSocket !== moboSocket) {
      this.issues.push({
        severity: 'error',
        category: 'Socket Mismatch',
        message: `CPU socket (${cpuSocket}) is not compatible with motherboard socket (${moboSocket})`,
        components: [build.cpu.name, build.motherboard.name],
        suggestion: `Choose a motherboard with ${cpuSocket} socket or a CPU with ${moboSocket} socket`,
      });
    }
  }

  private checkRamCompatibility(build: PCBuild): void {
    if (!build.ram || build.ram.length === 0 || !build.motherboard) return;

    const moboRamType = build.motherboard.compatibilityData.ramType;
    const moboRamSlots = build.motherboard.compatibilityData.ramSlots || 4;

    // Check RAM type compatibility
    for (const ram of build.ram) {
      const ramType = ram.compatibilityData.type;
      if (ramType && moboRamType && ramType !== moboRamType) {
        this.issues.push({
          severity: 'error',
          category: 'RAM Type Mismatch',
          message: `${ram.name} (${ramType}) is not compatible with motherboard (${moboRamType})`,
          components: [ram.name, build.motherboard.name],
          suggestion: `Use ${moboRamType} RAM modules`,
        });
      }
    }

    // Check number of RAM sticks vs available slots
    if (build.ram.length > moboRamSlots) {
      this.issues.push({
        severity: 'error',
        category: 'Insufficient RAM Slots',
        message: `Motherboard has only ${moboRamSlots} RAM slots, but ${build.ram.length} modules selected`,
        components: [build.motherboard.name],
        suggestion: `Reduce number of RAM modules or choose motherboard with more slots`,
      });
    }

    // Check RAM speed vs motherboard max speed
    const maxRamSpeed = build.motherboard.compatibilityData.maxRamSpeed;
    if (maxRamSpeed) {
      for (const ram of build.ram) {
        const ramSpeed = ram.compatibilityData.speed;
        if (ramSpeed && ramSpeed > maxRamSpeed) {
          this.warnings.push(
            `${ram.name} (${ramSpeed}MHz) exceeds motherboard max speed (${maxRamSpeed}MHz). Will run at ${maxRamSpeed}MHz.`
          );
        }
      }
    }
  }

  private checkGpuCaseSize(build: PCBuild): void {
    if (!build.gpu || !build.case) return;

    const gpuLength = build.gpu.compatibilityData.length;
    const maxGpuLength = build.case.compatibilityData.maxGpuLength;

    if (gpuLength && maxGpuLength && gpuLength > maxGpuLength) {
      this.issues.push({
        severity: 'error',
        category: 'GPU Too Large',
        message: `GPU length (${gpuLength}mm) exceeds case maximum (${maxGpuLength}mm)`,
        components: [build.gpu.name, build.case.name],
        suggestion: `Choose a larger case or a shorter GPU`,
      });
    }

    // Warning if GPU is close to max length (within 10mm)
    if (gpuLength && maxGpuLength && gpuLength > maxGpuLength - 10 && gpuLength <= maxGpuLength) {
      this.warnings.push(
        `GPU length (${gpuLength}mm) is very close to case maximum (${maxGpuLength}mm). Cable management may be tight.`
      );
    }
  }

  private checkCoolerHeight(build: PCBuild): void {
    if (!build.cooling || !build.case) return;

    const coolerHeight = build.cooling.compatibilityData.coolerHeight;
    const maxCoolerHeight = build.case.compatibilityData.maxCoolerHeight;

    if (coolerHeight && maxCoolerHeight && coolerHeight > maxCoolerHeight) {
      this.issues.push({
        severity: 'error',
        category: 'Cooler Too Tall',
        message: `Cooler height (${coolerHeight}mm) exceeds case maximum (${maxCoolerHeight}mm)`,
        components: [build.cooling.name, build.case.name],
        suggestion: `Choose a larger case or a lower-profile cooler`,
      });
    }

    // Check cooler socket compatibility
    if (build.cpu && build.cooling) {
      const cpuSocket = build.cpu.compatibilityData.socket;
      const compatibleSockets = build.cooling.compatibilityData.compatibleSockets || [];

      if (cpuSocket && compatibleSockets.length > 0 && !compatibleSockets.includes(cpuSocket)) {
        this.issues.push({
          severity: 'error',
          category: 'Cooler Socket Incompatible',
          message: `Cooler does not support CPU socket ${cpuSocket}`,
          components: [build.cooling.name, build.cpu.name],
          suggestion: `Choose a cooler compatible with ${cpuSocket}`,
        });
      }
    }
  }

  private checkPsuLength(build: PCBuild): void {
    if (!build.psu || !build.case) return;

    const psuLength = build.psu.compatibilityData.psuLength;
    const maxPsuLength = build.case.compatibilityData.maxPsuLength;

    if (psuLength && maxPsuLength && psuLength > maxPsuLength) {
      this.issues.push({
        severity: 'error',
        category: 'PSU Too Long',
        message: `PSU length (${psuLength}mm) exceeds case maximum (${maxPsuLength}mm)`,
        components: [build.psu.name, build.case.name],
        suggestion: `Choose a case that supports longer PSUs or a shorter PSU`,
      });
    }
  }

  private checkMotherboardFormFactor(build: PCBuild): void {
    if (!build.motherboard || !build.case) return;

    const moboFormFactor = build.motherboard.compatibilityData.formFactor;
    const supportedFormFactors = build.case.compatibilityData.supportedMotherboards || [];

    if (moboFormFactor && supportedFormFactors.length > 0 && !supportedFormFactors.includes(moboFormFactor)) {
      this.issues.push({
        severity: 'error',
        category: 'Motherboard Form Factor',
        message: `Case does not support ${moboFormFactor} motherboards`,
        components: [build.motherboard.name, build.case.name],
        suggestion: `Choose a case that supports ${moboFormFactor} or select a different motherboard form factor`,
      });
    }
  }

  private checkPcieCompatibility(build: PCBuild): void {
    if (!build.gpu || !build.motherboard) return;

    const moboSlots = build.motherboard.compatibilityData.pcieSlots;
    if (!moboSlots || !moboSlots.x16) {
      this.warnings.push('Cannot verify PCIe slot availability - motherboard PCIe data missing');
      return;
    }

    // Assuming GPU needs at least one x16 slot
    if (moboSlots.x16 < 1) {
      this.issues.push({
        severity: 'error',
        category: 'No PCIe x16 Slot',
        message: 'Motherboard has no PCIe x16 slots for GPU',
        components: [build.motherboard.name],
        suggestion: 'Choose a motherboard with at least one PCIe x16 slot',
      });
    }
  }

  private calculatePowerRequirements(build: PCBuild): {
    estimatedWattage: number;
    recommendedPSU: number;
    psuSufficient: boolean;
  } {
    let totalWattage = 0;

    // CPU TDP
    if (build.cpu?.compatibilityData.tdp) {
      totalWattage += build.cpu.compatibilityData.tdp;
    }

    // GPU TDP (estimate based on common values if not provided)
    if (build.gpu?.compatibilityData.tdp) {
      totalWattage += build.gpu.compatibilityData.tdp;
    }

    // RAM: ~3-5W per stick
    if (build.ram) {
      totalWattage += build.ram.length * 4;
    }

    // Storage: ~5-10W per drive
    if (build.ssd) {
      totalWattage += build.ssd.length * 5;
    }
    if (build.hdd) {
      totalWattage += build.hdd.length * 8;
    }

    // Motherboard: ~50-80W
    totalWattage += 65;

    // Cooling: ~5-15W (fans/pump)
    if (build.cooling) {
      totalWattage += 10;
    }

    // Add 20% headroom for efficiency and peak loads
    const recommendedPSU = Math.ceil((totalWattage * 1.2) / 50) * 50; // Round to nearest 50W

    // Check if selected PSU is sufficient
    const selectedPsuWattage = build.psu?.compatibilityData.wattage || 0;
    const psuSufficient = selectedPsuWattage >= recommendedPSU;

    if (build.psu && !psuSufficient) {
      this.issues.push({
        severity: 'error',
        category: 'Insufficient PSU',
        message: `PSU wattage (${selectedPsuWattage}W) is below recommended (${recommendedPSU}W)`,
        components: [build.psu.name],
        suggestion: `Choose a PSU with at least ${recommendedPSU}W capacity`,
      });
    }

    return {
      estimatedWattage: totalWattage,
      recommendedPSU,
      psuSufficient,
    };
  }
}

// Factory function for easy use
export function checkCompatibility(build: PCBuild): CompatibilityResult {
  const checker = new CompatibilityChecker();
  return checker.check(build);
}
