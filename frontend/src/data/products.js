import ceylonSpiceImage from '../assets/ceylon-spice.png'
import rainOnTeaImage from '../assets/rain-on-tea.png'
import gardenAfterglowImage from '../assets/garden-afterglow.png'

const products = [
  {
    id: 1,
    name: 'Ceylon Spice',
    category: 'Warm & Spicy',
    notes: 'Cinnamon, cardamom and orange',
    price: 2500,
    badge: 'Signature',
    image: ceylonSpiceImage,
  },
  {
    id: 2,
    name: 'Rain on Tea',
    category: 'Fresh & Earthy',
    notes: 'Green tea, botanical notes and cedarwood',
    price: 2800,
    badge: 'Popular',
    image: rainOnTeaImage,
  },
  {
    id: 3,
    name: 'Garden Afterglow',
    category: 'Floral',
    notes: 'Jasmine, soft florals and green leaves',
    price: 2500,
    badge: '',
    image: gardenAfterglowImage,
  },
]

export default products