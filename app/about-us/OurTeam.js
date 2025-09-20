import React from 'react';
import styles from './OurTeam.module.css';
import Image from 'next/image';
import kalpershImage from '@/app/assets/KalpeshBohra.jpeg'
import prathameshImage from '@/app/assets/PrathameshShimpi.png'
import rushabhImage from '@/app/assets/RushabhSeth.png'

const teamMembers = [
  {
    id: 1,
    name: 'Prathamesh Shimpi',
    position: 'ASO Manager',
    image: prathameshImage,
  },
  {
    id: 2,
    name: 'Kalpesh Bohra',
    position: 'Growth Manager',
    image: kalpershImage,
  },
  {
    id: 3,
    name: 'Rushabh Sheth',
    position: 'Chief Business Officer',
    image: rushabhImage,
  },
];

const OurTeam = () => {
  return (
    <section className={styles.ourTeamContainer}>
      <h2 className={styles.heading}>Meet Our Executive Team</h2>
      <p className={styles.subheading}>The driving force behind our innovation and success.</p>
      <div className={styles.teamGrid}>
        {teamMembers.map((member) => (
          <div key={member.id} className={styles.teamMemberCard}>
            <Image src={member.image} alt={member.name} width={120} height={120} className={styles.memberImage} />
            <h3 className={styles.memberName}>{member.name}</h3>
            <p className={styles.memberPosition}>{member.position}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurTeam;
