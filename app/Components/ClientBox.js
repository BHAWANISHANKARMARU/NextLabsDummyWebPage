import styles from './ClientBox.module.css';
import Image from 'next/image';
const clients = [
    {
      name: "Goibibo",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b3987060e84455c8eaf_Clients-27-removebg-preview.webp",
    },
    {
      name: "Housing.com",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b395b94187807ae706a_Clients-30.webp",
    },
    {
      name: "MakeMyTrip",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b391ae3455f0685cf32_Clients-29.webp",
    },
    {
      name: "NoBroker",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b3963a8783936ade760_clients-36.webp",
    },
    {
      name: "Jabong",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b39029d0224515a1687_Clients-31.webp",
    },
    {
      name: "ShareChat",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b39ee175f858cafb42a_Clients-11.webp",
    },
    {
      name: "Snapdeal",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b39e74e601293ed5cad_Clients-06.webp",
    },
    {
      name: "Kotak Bank",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b39ee175fdb81afb429_Clients-10.webp",
    },
    {
      name: "Yes Bank",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b3885a5c06a93a907cf_Clients-12.webp",
    },
    {
      name: "MagicBricks",
      logo: "https://cdn.prod.website-files.com/62011da2e1be285c04bfb6c3/62de4b394d21ac7a5b3a1ea6_Clients-04.webp",
    },
  ];

// Duplicate the brands to create a seamless loop
const extendedClients = [...clients, ...clients];

export default function ClientBox() {
  return (
    <div className={styles.clientBoxContainer}>
      <h2 className={styles.title}>Trusted by the world&apos;s best companies</h2>

      <div className={styles.scroller}>
        <div className={styles.scrollerInner}>
          {extendedClients.map((client, index) => (
            <div className={styles.logoContainer} key={index}>
              <Image
                src={client.logo}
                alt={client.name}
                width={150}
                height={150}
                className={styles.logo}
              />              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
