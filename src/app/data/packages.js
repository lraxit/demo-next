const images = '/images/packages'

export const packages = {
  'christmas-lights-tour': {
    title: 'Christmas Lights Tour',
    description:
      'Celebrate the season with a Christmas lights tour alongside family and friends. Enjoy the holiday displays from the comfort of a limousine while our professional driver handles the driving.',
    thumbnailImage: `${images}/christmas-lights-tour/thumbnail.png`,
    images: [`${images}/christmas-lights-tour/thumbnail.png`],
    questions: [
      { id: 'areas', label: 'Preferred neighborhoods' },
      { id: 'duration', label: 'Requested tour length', placeholder: 'e.g. 2 hours' },
    ],
  },
  prom: {
    title: 'Prom & Graduation',
    description:
      'Make your prom or graduation unforgettable with a limousine ride alongside your friends. Arrive in style and enjoy a comfortable ride without worrying about directions, traffic, or parking. Our professional drivers make your safety their first priority, so you can focus on celebrating.',
    thumbnailImage: `${images}/prom/thumbnail.jpg`,
    images: [],
    questions: [
      { id: 'school', label: 'School' },
      { id: 'venue', label: 'Event venue' },
    ],
  },
  corporate: {
    title: 'Corporate Sedan & Town Car Service',
    description:
      'Travel comfortably between meetings, business events, and hotel stays with our corporate transportation service. Our professional drivers handle the driving so you can prepare for your next meeting or relax along the way.',
    thumbnailImage: `${images}/corporate/thumbnail.png`,
    images: [],
    questions: [{ id: 'company', label: 'Company name' }],
  },
  airport: {
    title: 'Airport Pickup & Drop-Off',
    description:
      'Start or finish your trip with a comfortable ride to or from the airport. Provide your flight details when booking, and our professional drivers will help coordinate your transportation. From assisting with luggage to navigating airport traffic, we work to make your transfer as smooth as possible.',
    thumbnailImage: `${images}/airport/thumbnail.jpg`,
    images: [`${images}/airport/thumbnail.jpg`],
    questions: [
      { id: 'terminal', label: 'Terminal', placeholder: 'A' },
      { id: 'airline', label: 'Airline', placeholder: 'United Airlines' },
      { id: 'flightNumber', label: 'Flight number', placeholder: 'UA 1234' },
      { id: 'flightTime', label: 'Scheduled arrival or departure', type: 'time' },
    ],
  },
  wedding: {
    title: 'Weddings',
    description:
      'Let us help make your wedding day as wonderful and stress-free as possible. From arriving at your ceremony to heading off on your honeymoon, our professional chauffeurs provide courteous service and comfortable transportation. Let us handle the driving while you enjoy your special day.',
    thumbnailImage: `${images}/wedding/thumbnail.jpg`,
    images: [],
    questions: [
      { id: 'ceremony', label: 'Ceremony location' },
      { id: 'reception', label: 'Reception location' },
    ],
  },
  birthday: {
    title: 'Birthday Celebrations',
    description:
      'Make your birthday a celebration to remember with a limousine ride alongside family and friends. Whether you are planning a surprise party, a night out, or a special milestone birthday, our professional drivers will handle the transportation while you enjoy the celebration.',
    thumbnailImage: `${images}/birthday/thumbnail.jpg`,
    images: [],
    questions: [{ id: 'plans', label: 'Birthday plans', type: 'textarea' }],
  },
  'wine-tours': {
    title: 'Wine Tours',
    description:
      'Explore Northern California’s wineries and vineyards with family and friends from the comfort of a limousine. Whether you are visiting your favorite wineries or discovering somewhere new, our professional drivers will handle the transportation so everyone can relax and enjoy the experience.',
    thumbnailImage: `${images}/wine-tours/thumbnail.jpg`,
    images: [],
    questions: [{ id: 'wineries', label: 'Wineries you plan to visit', type: 'textarea' }],
  },
}
