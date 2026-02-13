import React from 'react';
import RestaurantDetail from './RestaurantDetail';
import RestaurantProducts from './RestaurantProducts/index';

const Detail = () => {
  return (
    <div>
      <div className="shadow">
        <div className="container">
           <RestaurantDetail/>
        </div>
      </div>

      <div className="shadow">
        <div className="container">
           <RestaurantProducts/>
        </div>
      </div>
    </div>
  );
}

export default Detail;
