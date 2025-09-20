import React from 'react';
import BootstrapForm from './BootstrapForm';
import OurOffices from './OurOffices';
import FaqSection from './FaqSection';

const ContactPage = () => {
  return (
    <div>
      <OurOffices />
      <BootstrapForm />
      <FaqSection />
    </div>
  );
};

export default ContactPage;