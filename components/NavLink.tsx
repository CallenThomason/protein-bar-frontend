"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

 
//what is sent down to the navlink
interface NavLinkProps{
    href: string; 
    children: React.ReactNode; 
}

const NavLink = ({href, children}: NavLinkProps) => {
   let isActive = false; 
  
        //sets the new list
         const pathname = usePathname();
       isActive = pathname === href; 
        
  


 
  
  
  return (
    // format for our links
   <Link href={href} className={isActive? "text-slate-800 font-bold": "text-zinc-500"}>{children}</Link>
  )
}

export default NavLink
