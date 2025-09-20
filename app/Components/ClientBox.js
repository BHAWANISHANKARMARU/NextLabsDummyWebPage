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
    <div className="py-5 text-center position-relative overflow-hidden">
      <h2 className={`${styles.title} fs-1 fw-bold mb-5 position-relative`}>Trusted by the world&apos;s best companies</h2>

      <div className={`${styles.scroller} mw-100 mx-auto overflow-hidden position-relative`}>
        <div className={`${styles.scrollerInner} d-flex gap-4`}>
          {extendedClients.map((client, index) => (
            <div className={`${styles.logoContainer} d-flex align-items-center justify-content-center rounded-3`} key={index}>
              <Image
                src={client.logo}
                alt={client.name}
                width={150}
                height={150}
                className={`${styles.logo} mh-150 mw-100`}

              />              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
