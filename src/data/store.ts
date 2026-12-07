export interface Branch {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export const store = {
  name: "Berlin Store",
  phone: "75728111",
  whatsapp: "https://wa.me/59175728111",
  branches: [
    {
      id: "fortunato-gumiel",
      name: "Casa Berlin",
      address: "Calle Fortunato Gumiel s/n, entre Av. América y Av. Antofagasta (ex Viva), Potosí",
      lat: -19.584842,
      lng: -65.757987,
    },
  ] as Branch[],
  socials: {
    tiktok: "https://www.tiktok.com/@appleberlin_bolivia",
    facebook: "https://www.facebook.com/AppleBerlinBo/",
    instagram: "https://www.instagram.com/appleberlin_bo/",
  },
};