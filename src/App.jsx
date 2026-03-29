import { Routes, Route } from "react-router"
import { MainLayout } from "./layouts"
import { HomePage } from "./pages/HomePage/HomePage"

function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />} >
          <Route path="/" element={<HomePage/>} />
        </Route>
      </Routes>
    </>
  )
}

export default App
