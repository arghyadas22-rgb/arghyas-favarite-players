import React, { use } from 'react';

const Countries = ({countypromise}) => {
    const countriesData = use(countypromise);
    const countries = countriesData.countries
    console.log(countries);
    return (
        <div>
            <h1>In The Go....{countries.length}</h1>
        </div>
    );
};

export default Countries;