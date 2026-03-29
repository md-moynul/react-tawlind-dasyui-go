import React, { use } from 'react';
import Card from '../Cards/Card';

const PricingOptions = ({pricingPromise}) => {
    const pricing = use(pricingPromise);
    
    return (
        <div className='pt-10 '>
            <h2 className='text-6xl text-center'>Get our JYM subscription</h2>
            <div className='grid  md:grid-cols-2 xl:grid-cols-3 gap-10  pt-15 justify-center items-center'>
                {
                    pricing.map(item => <Card key={item.id} item={item}></Card>)
                }
            </div>
        </div>
    );
};

export default PricingOptions;