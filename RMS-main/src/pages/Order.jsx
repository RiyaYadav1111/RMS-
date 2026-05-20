import React from 'react';
import OrdertopCard from '../components/OrdertopCard';
import OrderTable from '../components/OrderTable';
import ViewOrder from '../components/ViewOrder';

const Order = () => {
  return (
    <div>
        <div className='staff-left text-4xl text-[#7b5a11cf] top-0 ml-10 font-semibold'>
          <h1>Orders</h1>
        </div>
      <OrdertopCard/>
      <OrderTable/>
      <ViewOrder/>
    </div>
  );
}

export default Order;
