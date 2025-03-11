import logo from '../assets/kevinRushLogo.png'
import { FaLinkedin } from 'react-icons/fa'
import { FaGithub } from 'react-icons/fa'
import { FaSquareXTwitter } from 'react-icons/fa6'
import { FaInstagram } from 'react-icons/fa'


const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-6 mb-20">
        <div className="flex flex-shrink-0 items-center">
            <img src={logo} alt="logo"
            className='w-10 mx-2'
            />
        </div>
        <div className='flex items-center justify-center gap-4 text-2xl'>
            <FaLinkedin/>
            <FaGithub/>
            <FaSquareXTwitter/>
            <FaInstagram/>
        </div>
    </nav>
  )
}

export default Navbar