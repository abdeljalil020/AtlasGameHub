# Compatibility Engine Documentation

## Overview
The Compatibility Engine is a comprehensive system that validates PC component compatibility, calculates power requirements, and helps users build working systems.

---

## Features

### 1. **Socket Compatibility**
- Validates CPU socket matches motherboard socket
- Prevents incompatible CPU/motherboard combinations
- Examples: AM5 CPU with B650 motherboard ✅, AM5 CPU with Z790 motherboard ❌

### 2. **RAM Compatibility**
- Checks RAM type (DDR4/DDR5) matches motherboard
- Validates number of RAM sticks vs available slots
- Warns if RAM speed exceeds motherboard maximum

### 3. **Physical Size Compatibility**
- **GPU Length**: Ensures GPU fits in case
- **Cooler Height**: Validates cooler clearance in case
- **PSU Length**: Checks PSU fits in case
- **Motherboard Form Factor**: Validates case supports motherboard size (ATX/mATX/Mini-ITX)

### 4. **Power Calculation**
- Calculates total system power draw based on TDP values
- Recommends PSU wattage with 20% headroom
- Validates selected PSU is sufficient
- Component power estimates:
  - CPU: Based on TDP
  - GPU: Based on TDP
  - RAM: ~4W per stick
  - Storage: 5-8W per drive
  - Motherboard: ~65W
  - Cooling: ~10W

### 5. **PCIe Compatibility**
- Ensures motherboard has available PCIe x16 slots for GPU
- Validates slot availability

### 6. **Cooler Socket Compatibility**
- Checks cooler supports CPU socket
- Prevents mounting incompatible coolers

---

## API Endpoints

### 1. Validate Complete Build
```http
POST /api/validate-build
Content-Type: application/json

{
  "cpu": { "id": 1, "name": "AMD Ryzen 7 7800X3D", "category": "CPU", "compatibilityData": {...}, "price": 45000 },
  "gpu": { "id": 2, "name": "RTX 4070", "category": "GPU", "compatibilityData": {...}, "price": 75000 },
  "motherboard": { "id": 3, "name": "ASUS B650", "category": "Motherboard", "compatibilityData": {...}, "price": 25000 },
  "ram": [{ "id": 4, "name": "32GB DDR5", "category": "RAM", "compatibilityData": {...}, "price": 18000 }],
  "psu": { "id": 5, "name": "750W 80+ Gold", "category": "PSU", "compatibilityData": {...}, "price": 15000 },
  "case": { "id": 6, "name": "NZXT H510", "category": "Case", "compatibilityData": {...}, "price": 12000 }
}
```

**Response:**
```json
{
  "isCompatible": true,
  "issues": [],
  "powerAnalysis": {
    "estimatedWattage": 420,
    "recommendedPSU": 550,
    "psuSufficient": true
  },
  "warnings": []
}
```

**With Issues:**
```json
{
  "isCompatible": false,
  "issues": [
    {
      "severity": "error",
      "category": "Socket Mismatch",
      "message": "CPU socket (AM5) is not compatible with motherboard socket (LGA1700)",
      "components": ["AMD Ryzen 7 7800X3D", "ASUS Z790"],
      "suggestion": "Choose a motherboard with AM5 socket or a CPU with LGA1700 socket"
    }
  ],
  "powerAnalysis": {
    "estimatedWattage": 420,
    "recommendedPSU": 550,
    "psuSufficient": true
  },
  "warnings": []
}
```

### 2. Calculate Power Only
```http
POST /api/calculate-power
Content-Type: application/json

{
  "cpu": {...},
  "gpu": {...}
}
```

**Response:**
```json
{
  "estimatedWattage": 420,
  "recommendedPSU": 550,
  "psuSufficient": true
}
```

### 3. Get Compatible Parts
```http
GET /api/compatible-parts/GPU?build=<encoded-current-build>
```

Returns only GPUs compatible with the current build configuration.

**Example:**
```
GET /api/compatible-parts/GPU?build=%7B%22cpu%22%3A%7B...%7D%7D
```

---

## Frontend Components

### 1. CompatibilityNotice
Displays compatibility issues and warnings.

```tsx
import CompatibilityNotice from '@/components/CompatibilityNotice';

<CompatibilityNotice
  issues={compatibilityResult.issues}
  showWhenCompatible={true}
/>
```

**Features:**
- ✅ Success message when all compatible
- ❌ Error alerts (red) for blocking issues
- ⚠️ Warning alerts (yellow) for non-blocking issues
- Shows affected components
- Provides suggestions for fixing issues

### 2. PowerCalculator
Displays real-time power consumption and PSU sufficiency.

```tsx
import PowerCalculator from '@/components/PowerCalculator';

<PowerCalculator
  powerAnalysis={result.powerAnalysis}
  selectedPSU={{ name: "750W 80+ Gold", wattage: 750 }}
/>
```

**Features:**
- Power draw visualization
- Progress bar showing PSU usage percentage
- Status indicators (✅ sufficient, ⚠️ high usage, ❌ insufficient)
- PSU recommendation when needed
- Detailed power breakdown

---

## Usage in Configurator

### Example Integration:
```tsx
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import CompatibilityNotice from '@/components/CompatibilityNotice';
import PowerCalculator from '@/components/PowerCalculator';

function Configurator() {
  const [currentBuild, setCurrentBuild] = useState({});

  const validateBuild = useMutation({
    mutationFn: (build) => apiRequest('POST', '/api/validate-build', build),
  });

  useEffect(() => {
    if (Object.keys(currentBuild).length > 0) {
      validateBuild.mutate(currentBuild);
    }
  }, [currentBuild]);

  return (
    <div>
      {/* Part selection UI */}

      {/* Compatibility Results */}
      {validateBuild.data && (
        <>
          <CompatibilityNotice issues={validateBuild.data.issues} />
          <PowerCalculator
            powerAnalysis={validateBuild.data.powerAnalysis}
            selectedPSU={currentBuild.psu}
          />
        </>
      )}
    </div>
  );
}
```

---

## Compatibility Data Format

### Product Schema Requirements

Each product's `compatibilityData` field should contain relevant specs:

#### CPU
```json
{
  "socket": "AM5",
  "tdp": 120
}
```

#### Motherboard
```json
{
  "cpuSocket": "AM5",
  "chipset": "B650",
  "ramType": "DDR5",
  "ramSlots": 4,
  "maxRamSpeed": 6000,
  "pcieSlots": { "x16": 2, "x1": 2 },
  "formFactor": "ATX"
}
```

#### RAM
```json
{
  "type": "DDR5",
  "speed": 6000,
  "capacity": 32
}
```

#### GPU
```json
{
  "length": 305,
  "height": 2.5,
  "tdp": 200,
  "pcieVersion": "4.0"
}
```

#### PSU
```json
{
  "wattage": 750,
  "efficiency": "80+ Gold",
  "modular": "Full",
  "psuLength": 160
}
```

#### Case
```json
{
  "maxGpuLength": 380,
  "maxCoolerHeight": 165,
  "maxPsuLength": 220,
  "supportedMotherboards": ["ATX", "mATX", "Mini-ITX"]
}
```

#### Cooling
```json
{
  "coolerHeight": 155,
  "coolerType": "Air",
  "compatibleSockets": ["AM5", "AM4", "LGA1700"]
}
```

---

## Issue Severity Levels

### Error (Blocking)
- **Socket mismatch** - CPU won't physically fit
- **RAM type mismatch** - DDR4 in DDR5 slot
- **Insufficient RAM slots**
- **GPU too large for case**
- **Cooler too tall for case**
- **PSU too long for case**
- **Motherboard form factor not supported**
- **Insufficient PSU wattage**
- **No PCIe x16 slot**

### Warning (Non-blocking)
- **RAM speed exceeds motherboard max** - Will run at lower speed
- **High PSU usage (75-90%)** - Works but limits upgrades
- **GPU close to case max length** - Tight fit

---

## Testing

### Test Cases

1. **Valid Build** - All compatible components
2. **Socket Mismatch** - AM5 CPU + LGA1700 Motherboard
3. **RAM Mismatch** - DDR4 RAM + DDR5 Motherboard
4. **Too Many RAM Sticks** - 5 sticks in 4-slot board
5. **GPU Too Large** - 350mm GPU in case with 320mm clearance
6. **Cooler Too Tall** - 170mm cooler in case with 160mm clearance
7. **Insufficient PSU** - 450W PSU with 550W requirement
8. **High PSU Usage** - 600W load on 650W PSU (warning)

### Example Test:
```typescript
const testBuild = {
  cpu: { compatibilityData: { socket: "AM5", tdp: 120 } },
  motherboard: { compatibilityData: { cpuSocket: "LGA1700" } }
};

const result = checkCompatibility(testBuild);
// Expected: isCompatible = false, 1 socket mismatch error
```

---

## Next Steps

1. **Populate Product Data** - Add compatibility data to all products in database
2. **Integrate with Configurator** - Wire up to `/build` page
3. **Test Thoroughly** - Test all validation rules
4. **Add More Rules** - Chipset compatibility, M.2 slots, etc.
5. **Performance Optimization** - Cache validation results
6. **Real-time Filtering** - Only show compatible parts in dropdowns

---

## Admin Panel Integration

Admin should be able to:
1. ✏️ **Edit Compatibility Rules** - Manage validation logic
2. 📊 **View Compatibility Matrix** - See which parts work together
3. ⚙️ **Configure TDP Values** - Update power calculations
4. 🧪 **Test Builds** - Validate builds before publishing

---

## Status

✅ **Complete**
- Socket compatibility
- RAM compatibility
- Physical size checks
- Power calculation
- API endpoints
- Frontend components

⏳ **Future Enhancements**
- Chipset-specific features validation
- M.2 slot compatibility
- BIOS version requirements
- Real-time stock integration
- Build popularity/recommendation engine

---

**Created:** Phase 3 Implementation
**Last Updated:** October 29, 2025
