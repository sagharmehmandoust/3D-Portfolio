import * as THREE from "three";

const HeroLights = () => (
  <>
    {/* lamp's light */}
    <spotLight
      position={[2, 6, 6]}
      angle={0.15}
      penumbra={0.2}
      intensity={100}
      color="white"
    />
    {/* overhead lamp */}
    <spotLight
      position={[4, 5, 4]}
      angle={0.5}
      penumbra={0.8}
      intensity={60}
      color="#50b2f1"
    />
    <spotLight
      position={[-3, 5, 5]}
      angle={0.4}
      penumbra={1}
      intensity={60}
      color="#c05184"
    />
    {/* area light for soft moody fill */}
    <primitive
      object={new THREE.RectAreaLight("#ecc8a2", 1, 3, 3)}
      position={[1, 3, 4]}
      rotation={[-Math.PI / 4, Math.PI / 4, 0]}
      intensity={15}
    />
    {/* subtle point light for atmospheric tone */}
    <pointLight position={[0, 1, 0]} intensity={10} color="#88a4b8" />
    <pointLight position={[1, 2, -2]} intensity={10} color="#0d00a4" />
  </>
);

export default HeroLights;
