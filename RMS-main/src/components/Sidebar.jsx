import React from 'react'
import logo from '../assets/logo.png'
import {House} from 'lucide-react'
import {Table} from 'lucide-react'
import { NotepadText } from 'lucide-react'
import { SquareMenu } from 'lucide-react'
import {UserRound} from 'lucide-react'
import {ChartNoAxesCombined} from 'lucide-react'
import { Bolt } from 'lucide-react'
import {ReceiptIndianRupee} from 'lucide-react'
import { Link } from 'react-router-dom' 
const Sidebar = () => {
  return (
    <>
            <div className=' bg-[#f8edd5ce] h-screen fixed left-0 top-0 w-60 min-h-screen'> 
            <ul className='text-xl p-2 text-[#7b5a11cf] font-semibold  leading-12'>
              
              <div className='flex justify-center'>
                <img src={logo} alt="logo" className='w-30  cursor-pointer rounded-full mb-10' />
              </div>
              
                <li>
                  <Link to= '/' className='flex items-center gap-2 p-2 rounded-lg hover:bg-[#F9E4C0] hover:border-b-2 transition-all duration-50'> 
                    <House /><span>Dashboard</span>
                   </Link>
                </li>
                <li>
                  <Link to='/table' className='flex items-center gap-2 p-2 rounded-lg  hover:bg-[#F9E4C0] hover:border-b-2 transition-all duration-50'>
                    <Table /><span>Tables</span>
                  </Link>
                </li>
                <li>
                  <Link to='/order' className='flex items-center gap-2 p-2 rounded-lg hover:bg-[#F9E4C0] hover:border-b-2 transition-all duration-50'>
                    <NotepadText /> <span>Orders</span>
                  </Link>
                </li>
                <li>
                  <Link to='/menu' className='flex items-center gap-2 p-2 rounded-lg  hover:bg-[#F9E4C0] hover:border-b-2 transition-all duration-50'>
                      <SquareMenu /> <span>Menu</span>
                  </Link>
                </li>
                <li>
                  <Link to='/staff' className='flex items-center gap-2 p-2 rounded-lg  hover:bg-[#F9E4C0] hover:border-b-2 transition-all duration-50' >
                   <UserRound /> <span>Staff</span>
                  </Link>
                </li>
                  <li>
                  <Link to='/billing' className='flex items-center gap-2 p-2 rounded-lg  hover:bg-[#F9E4C0] hover:border-b-2 transition-all duration-50'>
                   <ReceiptIndianRupee /> <span>Billing</span>
                  </Link>
                </li>
                <li>
                  <Link to='/report' className='flex items-center gap-2 p-2 rounded-lg  hover:bg-[#F9E4C0] hover:border-b-2 transition-all duration-50'>
                   <ChartNoAxesCombined /> <span>Report</span>
                  </Link>
                </li>
                
            </ul>
            </div>
      </>          
       
  )
}

export default Sidebar
