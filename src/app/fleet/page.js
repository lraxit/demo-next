import { cars } from '../data/vehicles.js'
import VehicleCard from '../components/VehicleCard.js'
import Carousel from '../components/Carousel.js'
import Divider from '../components/Divider.jsx'

export default function Fleet() {
  return (
    <div className="p-12">
      {/* Title */}
      <div className = "p-10 mt-10">
          <p className="font-semibold uppercase text-center mb-5">Browse our fleet</p>
          <Divider />
      </div>
      {/* Cars body */}
      <div className="grid grid-cols-3 gap-4">
          {Object.entries(cars).map(([slug, car]) => (
            <VehicleCard key={slug} slug={slug} car={car} />
          ))}
      </div>
    </div>
  )
}
