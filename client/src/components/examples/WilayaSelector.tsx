import WilayaSelector from "../WilayaSelector";
import { useState } from "react";

export default function WilayaSelectorExample() {
  const [wilaya, setWilaya] = useState("");

  return (
    <div className="p-8 max-w-md">
      <WilayaSelector value={wilaya} onChange={setWilaya} />
    </div>
  );
}
