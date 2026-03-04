// import { Canvas } from "@react-three/fiber"
// import { OrbitControls, Environment, useGLTF } from "@react-three/drei"
// import { Suspense } from "react"


// function Model(){
//   const {scene} = useGLTF("/model/modular_switch_plate.glb")
//   return <primitive object={scene} scale={1} />
// }




// export default function ModelViewer() {
//   return (
//     <Canvas style={{ height: "700px" }}>
//       <ambientLight intensity={0.5}/>
//       <directionalLight position={[5,5,5]} intensity={1}/>
//       <Suspense fallback={null}>
//         <Model />
//         <Environment preset="city" />
//       </Suspense>
//       <OrbitControls enableZoom={true}/>
//     </Canvas>
//   )
// }


import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, useGLTF } from "@react-three/drei"
import { Suspense } from "react"

function Model({ path }) {
  const { scene } = useGLTF(path)
  return <primitive object={scene} scale={2} />
}

export default function ModelViewer({ modelPath, small }) {
  return (
    <Canvas
      style={{ height: small ? "120px" : "500px" }}
      camera={{ position: [0, 0, 8] }}
    >
      <ambientLight intensity={0.5}/>
      <directionalLight position={[5,5,5]} intensity={1}/>

      <Suspense fallback={null}>
        <Model path={modelPath} />
        <Environment preset="city" />
      </Suspense>

      {!small && <OrbitControls enableZoom />}
    </Canvas>
  )
}