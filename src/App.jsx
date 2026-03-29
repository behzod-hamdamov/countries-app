import { Routes, Route } from "react-router"
import { MainLayout } from "./layouts"
import { HomePage } from "./pages/HomePage/HomePage"
import { DescriptionPage } from "./pages/DescriptionPage/DescriptionPage"

function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />} >
          <Route path="/" element={<HomePage/>} />
          <Route path="/description/:cca3" element={<DescriptionPage/>} />
        </Route>
      </Routes>
    </>
  )
}

export default App
