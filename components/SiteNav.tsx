"use client"

import NavLink from "./NavLink"



const SiteNav = () => {
  return (
    <nav className="flex items-center gap-4 border-b border-slate-300 px-8 py-4">
        <NavLink href="/">Home</NavLink>
        <NavLink href="/add">Add-Review</NavLink>
    </nav>
  )
}

export default SiteNav
