import React from 'react';
import Hero from './Hero';
import Stats from './Stats';
import Awards from './Awards';
import Pricing from './Pricing';
import Eductaion from './Eductaion';    
import OpenAccount from "../OpenAccount";


function HomePage() {
    return (
<>
      <Hero />
      <Awards />
      <Stats />
      <Pricing />
      <Eductaion />
      <OpenAccount />
</>
    )
};
export default HomePage;