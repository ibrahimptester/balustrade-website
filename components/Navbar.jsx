"use client"

import Link from "next/link";
import { useState } from "react";



const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    {
        name: "Products",
        path: "/products",
    },
    {
        name: "Projects",
        path: "/projects"
    },
    {
        name: "Process",
        path: "/process"
    },
    {
        name: "Factory",
        path: "/factory"
    },
    {
        name: "Services",
        path: "/services"
    },
    {
        name: "About",
        path: "/about"
    }
];


const Navbar = () => {
    
    return (
        <div className="p-5 max-w-full fixed right-0 left-0 bg-white z-50">
            <div className="flex items-center justify-between max-w-6xl container mx-auto">
                {/* LOGO */}
                <div className="font-bold">
                <Link href={"/"}>Balus Trading</Link>
                </div>

                {/* Menu Items */}
                <div className="md:flex gap-10 items-center mr-2 hidden">
                    <nav>
                        <ul className=" flex gap-4">
                        {
                            navLinks.map((navLink, index) => 
                                <li key={index} className="font-semibold hover:text-orange-500">
                                    <Link href={navLink.path}>
                                    {navLink.name}
                                    </Link>
                                </li>
                             )
                        }
                        </ul>
                        
                    </nav>
                {/* {Buttons} */}
                    <div className="flex gap-4 items-center"> 
                        <Link href={"/express-quote"} className="bg-orange-500 p-2 text-xs rounded-lg hover:bg-orange-700 text-white">Get Express Quote</Link>
                        <Link href={"/express-quote"} className="bg-orange-500 p-2 text-xs rounded-lg hover:bg-orange-700 text-white">Contact Us</Link>
                        <Link href={"/express-quote"} className="bg-orange-500 p-2 text-xs rounded-lg hover:bg-orange-700 text-white">+00011188855</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Navbar;
