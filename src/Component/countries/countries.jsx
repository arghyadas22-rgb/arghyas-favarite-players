import React, { use } from 'react';
import Country from '../Country/country';
import './coutries.css'



const Countries = ({ countypromise }) => {
    const countriesData = use(countypromise);
    const countries = countriesData.countries
    console.log(countries);
    return (
        <div>
            <h1 className='head'>In The Go....{countries.length}</h1>
            <div className='countries'>
                {
                    countries.map(country => <Country country={country}>
                        key = {country.cca3.cca3}
                    </Country>)
                }
            </div>
        </div>
    );
};

export default Countries;