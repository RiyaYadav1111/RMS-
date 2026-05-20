import React from 'react'
import { Download } from 'lucide-react';


// INVOICE DATA ARRAY

const invoiceData = [

  {
    invoiceNo: "INV-1001",
    tableNo: "T-01",
    amount: "₹1,250",
    payment: "UPI",
    paymentDate: "18 May 2026",
  },

  {
    invoiceNo: "INV-1002",
    tableNo: "T-05",
    amount: "₹2,100",
    payment: "Cash",
    paymentDate: "18 May 2026",
  },

  {
    invoiceNo: "INV-1003",
    tableNo: "T-03",
    amount: "₹980",
    payment: "Card",
    paymentDate: "17 May 2026",
  },

  {
    invoiceNo: "INV-1004",
    tableNo: "T-07",
    amount: "₹3,450",
    payment: "UPI",
    paymentDate: "17 May 2026",
  },

  {
    invoiceNo: "INV-1005",
    tableNo: "T-02",
    amount: "₹1,780",
    payment: "Cash",
    paymentDate: "16 May 2026",
  },

  {
    invoiceNo: "INV-1006",
    tableNo: "T-10",
    amount: "₹2,650",
    payment: "Card",
    paymentDate: "16 May 2026",
  },

];



// INVOICE ROW COMPONENT

const InvoiceRow = ({
  invoiceNo,
  tableNo,
  amount,
  payment,
  paymentDate
}) => {

  return (

    <tr>

      <td className="p-5 text-center">
        {invoiceNo}
      </td>

      <td className="p-5 text-center">
        {tableNo}
      </td>

      <td className="p-5 text-center">
        {amount}
      </td>

      <td className="p-5 text-center">
        {payment}
      </td>

      <td className="p-5 text-center">
        {paymentDate}
      </td>

      <td className="p-5 text-center cursor-pointer">

        <div className='flex justify-center'>
          <Download />
        </div>

      </td>

    </tr>
  )
}



const Billing = () => {
  return (

    <div className='staff-main p-8 w-full '>

        <div className='flex justify-between items-center'>

            <div className='staff-left text-4xl text-[#7b5a11cf] top-0 ml-10 font-semibold'>
              <h1>Invoice</h1>
            </div>

        </div>


        <div className="table">

         <table className="w-250 border-gray-300 m-10 rouded-lg ">

          <thead>

            <tr className='bg-[#f8edd5ce]'>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Invoice No.
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Table
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Amount 
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Payment
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Date 
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Action
              </td>

           </tr>

          </thead>


          <tbody>

            {invoiceData.map((invoice, index) => (

              <InvoiceRow
                key={index}
                invoiceNo={invoice.invoiceNo}
                tableNo={invoice.tableNo}
                amount={invoice.amount}
                payment={invoice.payment}
                paymentDate={invoice.paymentDate}
              />

            ))}

          </tbody>

         </table>

        </div>

    </div>
  )
}

export default Billing;