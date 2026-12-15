const images = '/images/packages'

export const packages = {
  'christmas-lights-tour': {
    title: 'Christmas Lights Tour',
    description:
      'Celebrate the season with a Christmas lights tour alongside family and friends. Enjoy the holiday displays from the comfort of a limousine while our professional driver handles the driving.',
    thumbnailImage: `${images}/christmas-lights-tour/thumbnail.png`,
    images: [`${images}/christmas-lights-tour/thumbnail.png`],
    questions: [
      {
        id: 'christmasPreferredDisplays',
        label: 'Any displays or neighborhoods you would like to visit?',
        type: 'textarea',
        required: false,
        wide: true,
        maxLength: 500,
      },
    ],
  },
  prom: {
    title: 'Prom & Graduation',
    description:
      'Make your prom or graduation unforgettable with a limousine ride alongside your friends. Arrive in style and enjoy a comfortable ride without worrying about directions, traffic, or parking. Our professional drivers make your safety their first priority, so you can focus on celebrating.',
    thumbnailImage: `${images}/prom/thumbnail.jpg`,
    images: [],
    questions: [
      { id: 'promSchool', label: 'School name', type: 'text', required: false, maxLength: 150 },
      { id: 'promVenue', label: 'Event venue', type: 'address', required: false, maxLength: 250 },
    ],
  },
  corporate: {
    title: 'Corporate Sedan & Town Car Service',
    description:
      'Travel comfortably between meetings, business events, and hotel stays with our corporate transportation service. Our professional drivers handle the driving so you can prepare for your next meeting or relax along the way.',
    thumbnailImage: `${images}/corporate/thumbnail.png`,
    images: [],
    questions: [
      { id: 'companyName', label: 'Company name', type: 'text', required: false, maxLength: 150 },
      { id: 'corporateEvent', label: 'Meeting or event name', type: 'text', required: false, maxLength: 150 },
    ],
  },
  airport: {
    title: 'Airport Pickup & Drop-Off',
    description:
      'Start or finish your trip with a comfortable ride to or from the airport. Provide your flight details when booking, and our professional drivers will help coordinate your transportation. From assisting with luggage to navigating airport traffic, we work to make your transfer as smooth as possible.',
    thumbnailImage: `${images}/airport/thumbnail.jpg`,
    images: [`${images}/airport/thumbnail.jpg`],
  },
  wedding: {
    title: 'Weddings',
    description:
      'Let us help make your wedding day as wonderful and stress-free as possible. From arriving at your ceremony to heading off on your honeymoon, our professional chauffeurs provide courteous service and comfortable transportation. Let us handle the driving while you enjoy your special day.',
    thumbnailImage: `${images}/wedding/thumbnail.jpg`,
    images: [],
    questions: [
      { id: 'weddingCeremonyVenue', label: 'Ceremony venue', type: 'address', required: false, maxLength: 250 },
      { id: 'weddingReceptionVenue', label: 'Reception venue', type: 'address', required: false, maxLength: 250 },
      { id: 'weddingCeremonyTime', label: 'Ceremony time', type: 'time', required: false },
    ],
  },
  birthday: {
  title: 'Birthday Celebrations',
  description:
    'Make your birthday a celebration to remember with a limousine ride alongside family and friends. Whether you are planning a surprise party, a night out, or a special milestone birthday, our professional drivers will handle the transportation while you enjoy the celebration.',
  thumbnailImage: `${images}/birthday/thumbnail.jpg`,
  images: [],
},
'wine-tours': {
  title: 'Wine Tours',
  description:
    'Explore Northern California’s wineries and vineyards with family and friends from the comfort of a limousine. Whether you are visiting your favorite wineries or discovering somewhere new, our professional drivers will handle the transportation so everyone can relax and enjoy the experience.',
  thumbnailImage: `${images}/wine-tours/thumbnail.jpg`,
  images: [],
},
}
