import Image from 'next/image'
import Log from "../../../public/logo.png"
import Link from "next/link";
import Container from "./Container";


const NavLinks = [
    {
        id: 1,
        title: "Home",
        link: "/#",
    },
    {
        id: 2,
        title: "About",
        link: "/about",
    },{
        id: 3,
        title: "Menu",
        link: "/menu",
    },{
        id: 4,
        title: "Blogs",
        link: "/blogs",
    },
]

const Navbar = () => {
  return (
    <Container>
  <div className='shadow-xl px-7'>
      <div className='container py-3 sm:py-0'>
        <div className='flex justify-between items-center'>
        {/*logo section*/}
        <div>
       <Image
       src="/log.png"
       alt="logo"
       width={114}
       height={94}
      className='w-28'
       />
        </div>

        {/* link section */}
        <div className='flex justify-between items-center gap-4 px-7 font-bold'>
            <ul className='hidden sm:flex items-center gap-4'>
                {NavLinks.map((item) => (
                 <li key={item.id}>
                  <Link
                   href={item.link}
                   className='text-black hover:text-pink-400 duration-300 delay-150 inline-block py-4 px-4'
                  >
                  {item.title}
                  </Link>
                 </li>
                ))}
            </ul>
            <button className='bg-pink-500 px-4 py-1 text-white rounded-full hover:scale-105 duration-200'>Order</button>
        </div>
        </div>
      </div>
    </div>
    </Container>
  )
  
}

export default Navbar
