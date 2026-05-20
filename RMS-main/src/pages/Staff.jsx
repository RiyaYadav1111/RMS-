import React from 'react'
import { SquarePen } from 'lucide-react'
import { Trash } from 'lucide-react'


// STAFF DATA ARRAY

const staffData = [
  {
    name: "Rahul Sharma",
    role: "Waiter",
    phone: "9876543210",
    status: "Active"
  },

  {
    name: "Priya Patel",
    role: "Waiter",
    phone: "9876543210",
    status: "Active"
  },

  {
    name: "Amit Kumar",
    role: "Chef",
    phone: "9876543210",
    status: "Active"
  },

  {
    name: "Neha Singh",
    role: "Cashier",
    phone: "9876543210",
    status: "Inactive"
  },

  {
    name: "Suresh Das",
    role: "Manager",
    phone: "9876543210",
    status: "Active"
  }
]



// STAFF ROW COMPONENT

const StaffRow = ({ name, role, phone, status }) => {
  return (

    <tr>

      <td className=" p-5 text-center">
        {name}
      </td>

      <td className=" p-5 text-center">
        {role}
      </td>

      <td className=" p-5 text-center">
        {phone}
      </td>

      <td className={` p-5 text-center ${
        status === "Active"
        ? "text-green-900"
        : "text-red-700"
      }`}>
        {status}
      </td>

      <td className=" p-5 flex justify-center gap-5 text-center cursor-pointer">
        <SquarePen /> <Trash />
      </td>

    </tr>
  )
}



const Staff = () => {
  return (
    <div className='staff-main p-8 w-full '>

        <div className='flex justify-between items-center'>

            <div className='staff-left text-4xl text-[#7b5a11cf] top-0 ml-10 font-semibold'>
              <h1>Staff Members</h1>
            </div>
         
            <div className="staff-right mr-5">
              <button className='bg-[#D39A23] rounded-lg w-40 h-12 text-white cursor-pointer font-semibold'>
                <span>+</span> Add Member
              </button>
            </div>       

        </div>


        <div className="table">

         <table className="w-250 border-gray-300 m-10 rouded-lg ">

          <thead>

            <tr className='bg-[#f8edd5ce]'>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Name
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Role
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Phone
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Status
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Action
              </td>

           </tr>

          </thead>


          <tbody>

            {staffData.map((staff, index) => (

              <StaffRow
                key={index}
                name={staff.name}
                role={staff.role}
                phone={staff.phone}
                status={staff.status}
              />

            ))}

          </tbody>
           
         </table>   

        </div>

    </div>
  )
}

export default Staff