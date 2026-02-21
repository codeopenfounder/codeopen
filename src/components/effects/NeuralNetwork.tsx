import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { neuralNetworkConfig } from "../../lib/particles-config";

export default function NeuralNetwork() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const options = useMemo(() => neuralNetworkConfig, []);

  if (!init) return null;

  return (
    <Particles
      id="neural-network"
      options={options}
      className="absolute inset-0 w-full h-full"
    />
  );
}
