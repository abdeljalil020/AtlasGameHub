import TemplateCard from "../TemplateCard";
import esportsImage from "@assets/generated_images/Esports_1080p_gaming_PC_9c1c885a.png";

export default function TemplateCardExample() {
  return (
    <div className="p-8">
      <TemplateCard
        id="esports-1080p-good"
        title="Esports 1080p"
        tier="Good"
        target="Esports"
        resolution="1080p"
        fps="144fps"
        price={120000}
        readyUnits={5}
        cpu="AMD Ryzen 5 5600"
        gpu="RTX 4060"
        image={esportsImage}
      />
    </div>
  );
}
