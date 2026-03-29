import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const Card = ({ item }) => {
    const {name,price,duration,description,features,popular} =item;

    return (
        <div className="card h-100 bg-base-100 shadow-lg shadow-blue-500 border">
            <div className="card-body">
                <span className="badge badge-xs badge-warning text-black font-bold">{popular ?'Most Popular':'Popular' }</span>
                <div className="flex justify-between">
                    <h2 className="text-3xl font-bold">{name}</h2>
                    <span className="text-xl">${price}/{duration}</span>
                </div>
                <p>{description}</p>
                <ul className=" flex flex-col gap-2 text-xs">
                   {
                        features.map( (list , index) => <li className='flex gap-2' key={index}><CircleCheckBig className='text-green-400'></CircleCheckBig>  {list}</li>)
                   }
                </ul>
                <div className="mt-6">
                    <button className="btn btn-primary btn-block">Subscribe</button>
                </div>
            </div>
        </div>
    );
};

export default Card;