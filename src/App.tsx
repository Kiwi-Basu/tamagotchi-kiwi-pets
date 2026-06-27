import { useEffect } from "react"
import { PetEngine } from "./core/PetEngine"

const App = () => {
  useEffect(() => {
    const engine = new PetEngine();
    engine.start();
    return () => {
      engine.stop();
    }
  } , [] )
  return (
    <div className="w-screen h-screen bg-red-500 flex items-center justify-center text-white">
      Desktop Pet
    </div>
  )
}

export default App