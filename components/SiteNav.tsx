"use client"

import NavLink from "./NavLink"



const SiteNav = () => {
  return (
    <nav className="flex justify-between items-center gap-4 border-b border-slate-300 px-8 py-4 bg-slate-50">
       {/* calls the NavLink and gives it children to work with */}
        <NavLink href="/" ><div className="hover:underline">Home</div></NavLink>
        <NavLink href="/add"><div className="hover:underline">Add-Review</div></NavLink>
    </nav>
  )
}

export default SiteNav
