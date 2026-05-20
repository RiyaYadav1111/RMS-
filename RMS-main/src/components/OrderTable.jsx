import React from 'react'


// ORDER DATA ARRAY

const orderData = [

  {
    orderId: "#ORD-1001",
    table: "T-01",
    items: "2 Items",
    status: "Preparing",
    totalAmount: "₹1,250",
    time: "10:30 AM",
  },

  {
    orderId: "#ORD-1002",
    table: "T-05",
    items: "4 Items",
    status: "Ready",
    totalAmount: "₹2,100",
    time: "10:45 AM",
  },

  {
    orderId: "#ORD-1003",
    table: "T-03",
    items: "1 Item",
    status: "Received",
    totalAmount: "₹980",
    time: "11:00 AM",
  },

  {
    orderId: "#ORD-1004",
    table: "T-07",
    items: "5 Items",
    status: "Preparing",
    totalAmount: "₹3,450",
    time: "11:20 AM",
  },

  {
    orderId: "#ORD-1005",
    table: "T-02",
    items: "3 Items",
    status: "Ready",
    totalAmount: "₹1,780",
    time: "11:40 AM",
  },

  {
    orderId: "#ORD-1006",
    table: "T-10",
    items: "6 Items",
    status: "Received",
    totalAmount: "₹2,650",
    time: "12:10 PM",
  },

];



// ORDER ROW COMPONENT

const OrderRow = ({
  orderId,
  table,
  items,
  status,
  totalAmount,
  time
}) => {

  return (

    <tr>

      <td className="p-5 text-center">
        {orderId}
      </td>

      <td className="p-5 text-center">
        {table}
      </td>

      <td className="p-5 text-center">
        {items}
      </td>

      <td className={`p-5 text-center ${
        status === "Ready"
          ? "text-green-700"
          : status === "Preparing"
          ? "text-yellow-700"
          : "text-blue-700"
      }`}>
        {status}
      </td>

      <td className="p-5 text-center">
        {totalAmount}
      </td>

      <td className="p-5 text-center">
        {time}
      </td>

    </tr>
  )
}



const OrderTable = () => {

  return (

    <div className='staff-main p-8 w-full'>

      <div className='flex justify-between items-center'>

        

      </div>


      <div className="table">

        <table className="w-250 border-gray-300 m-10 rouded-lg">

          <thead>

            <tr className='bg-[#f8edd5ce]'>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Order ID
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Table
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Items
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Status
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Amount
              </td>

              <td className='border-0 p-5 text-[#7b5a11cf]'>
                Time
              </td>

            </tr>

          </thead>


          <tbody>

            {orderData.map((order, index) => (

              <OrderRow
                key={index}
                orderId={order.orderId}
                table={order.table}
                items={order.items}
                status={order.status}
                totalAmount={order.totalAmount}
                time={order.time}
              />

            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default OrderTable;