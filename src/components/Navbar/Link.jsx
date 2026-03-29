import React from 'react';

const Link = ({item}) => {
    return (
         <li className='mr-10 hover:bg-primary px-1.5 py-2 rounded'><a href={item.path}>{item.name}</a></li>
    );
};

export default Link;