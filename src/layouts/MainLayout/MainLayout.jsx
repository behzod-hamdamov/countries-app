import "./MainLayout.scss"

import { Header } from "../../components/"

import { Outlet } from "react-router"

export function MainLayout() {
  return (
    <div className="wrapper">
      <Header />
      <Outlet />
    </div>
  )
}
