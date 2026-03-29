import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';

const navItems = [
    {
        id: 1,
        name: "Home",
        path: "/"
    },
    {
        id: 2,
        name: "About",
        path: "/about"
    },
    {
        id: 3,
        name: "Services",
        path: "/services"
    },
    {
        id: 4,
        name: "Portfolio",
        path: "/portfolio"
    },
    {
        id: 5,
        name: "Contact",
        path: "/contact"
    }
];
const links = navItems.map(item => <Link key={item.id} item={item}></Link>)

const Nav = () => {
    const [status ,setStatus] = useState(false)
    return (

        <nav className='flex justify-between px-10 py-5'>
            <span className='flex gap-5' >
                <span onClick={() => {
                setStatus(!status)
            }}>
                    {
                    status ? <X className='md:hidden'></X>:<Menu className='md:hidden'></Menu>
                }
                </span>
                
                
                <ul className={`md:hidden bg-base-200 p-3 absolute duration-1000 ${status ? 'top-11' : '-top-50'}`}>
                    {links}
                </ul>
                <h3>My Website</h3>
            </span>

            <ul className="md:flex hidden justify-center ">

                {
                    links
                }
            </ul>
            {/* <ul  className='flex justify-center'>
                { 
                    navItems.map(item =><li className='mr-10 '><a href={item.path}>{item.name}</a></li> )
                }
            </ul> */}

            {/* <ul className='flex justify-center'>
                <li className='mr-10 '><a href="/">Home</a></li>
                <li className='mr-10 '><a href="/about">About</a></li>
                <li className='mr-10 '><a href="/blog ">Blog</a></li>
            </ul> */}
            <button className='btn hover:bg-primary'>login</button>
        </nav>
    );
};

export default Nav;