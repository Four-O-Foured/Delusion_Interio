
import { LiquidGlass } from "./components/LiquidGlass"
import MainRoutes from "./routes/MainRoutes"

const App = () => {
  return (
    <>
      <div className="max-w-screen bg-[#FAF3E1] min-h-screen">
        <LiquidGlass />
        <MainRoutes />
      </div>
    </>
  )
}

export default App