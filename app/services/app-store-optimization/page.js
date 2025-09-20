import React from 'react';
import AsoHero from './AsoHero';
import AsoClients from './AsoClients';
import AsoInnovationStack from './AsoInnovationStack';
import AsoAcquisitionFunnel from './AsoAcquisitionFunnel';
import AsoBestAgency from './AsoBestAgency';
import AsoEngagementRetention from './AsoEngagementRetention';
import AsoUserView from './AsoUserView';

const AsoPage = () => {
  return (
    <div>
      <AsoHero />
      <AsoClients />
      <AsoInnovationStack />
      <AsoAcquisitionFunnel />
      <AsoBestAgency />
      <AsoEngagementRetention />
      <AsoUserView />
    </div>
  );
};

export default AsoPage;