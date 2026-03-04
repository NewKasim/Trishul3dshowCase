// import { motion } from "framer-motion"
// import ModelViewer from "./ModelViewer"
// import { useState } from "react"

// export default function Hero() {

//    const [ selectModel,setSelectModel] = useState("/model/modular_switch_plate.glb")
   
//    const products = [
//     {
//       model:"/model/modular_switch_plate.glb",
//       image:"/assetes/demo.jpg"
//     },
    
//     {
//       model:"/model/socket_with_switch.glb",
//       image:"/assetes/demo.jpg"
//     }
//    ]

//   return (
//     <section className="section" style={{ minHeight: "100vh", display: "flex", alignItems: "center" }}>
      
//       <div style={{ flex: 1 }}>
//   <motion.h1 
//     initial={{ opacity: 0, y: 40 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 1 }}
//     style={{ fontSize: "60px" }}
//   >
//     Quality is Our Focus
//   </motion.h1>

//   <p style={{ margin: "20px 0", maxWidth: "500px" }}>
//     We believe in zero compromise with quality. Experience excellence through our immersive 3D product model and discover precision like never before.
//   </p>

//   <button>Explore Now</button>
// </div>

//       <div style={{ flex: 1 }}>
//         <ModelViewer modelpath={selectModel} />
//       </div>
//     </section>

    
  
  
  

//   )
// }


import { motion } from "framer-motion"
import ModelViewer from "./ModelViewer"
import { useState } from "react"

export default function Hero() {

  const [selectModel, setSelectModel] = useState("/model/modular_switch_plate.glb")

  const products = [
    {
      model: "/model/modular_switch_plate.glb",
      image: "/assets/demo.jpg"
    },
    {
      model: "/model/socket_with_switch.glb",
      image: "/assets/demo.jpg"
    }
  ]

  return (
    <>
      {/* 🔥 Hero Section */}
      <section 
        className="section" 
        style={{ 
          minHeight: "100vh", 
          display: "flex", 
          alignItems: "center",
          padding: "60px"
        }}
      >

        {/* Left Content */}
        <div style={{ flex: 1 }}>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ fontSize: "60px" }}
          >
            Quality is Our Focus
          </motion.h1>

          <p style={{ margin: "20px 0", maxWidth: "500px" }}>
            We believe in zero compromise with quality. 
            Experience excellence through our immersive 3D product model.
          </p>

          <button>Explore Now</button>
        </div>

        {/* Right 3D Model */}
        <div style={{ flex: 1 }}>
          <ModelViewer modelPath={selectModel} />
        </div>

      </section>

      {/* 🔥 Thumbnail Row */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        padding: "40px"
      }}>
        {products.map((item, index) => (
          <img
            key={index}
            src={item.image}
            alt="product preview"
            onClick={() => setSelectModel(item.model)}
            style={{
              width: "120px",
              height: "120px",
              objectFit: "cover",
              cursor: "pointer",
              borderRadius: "10px",
              border: selectModel === item.model
                ? "3px solid #00d9ff"
                : "2px solid #ccc",
              transition: "0.3s"
            }}
          />
        ))}
      </div>
    </>
  )
}