import React from 'react';
import { Hero } from '../components/home/Hero';
import { EditorialQuote } from '../components/home/EditorialQuote';
import { CapabilitiesGrid } from '../components/home/CapabilitiesGrid';
import { WhoWeServe } from '../components/home/WhoWeServe';
import { DeliveryLogistics } from '../components/home/DeliveryLogistics';
import { WhyReanae } from '../components/home/WhyReanae';
import { GovtCredibility } from '../components/home/GovtCredibility';
import { RfqTimeline } from '../components/home/RfqTimeline';

export const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <EditorialQuote />
      <CapabilitiesGrid />
      <WhoWeServe />
      <DeliveryLogistics />
      <WhyReanae />
      <GovtCredibility />
      <RfqTimeline />
    </main>
  );
};
