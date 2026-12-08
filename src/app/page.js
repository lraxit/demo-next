import Header from './components/Header.js'
import Reviews from '@/app/components/Reviews.js'
import Hero from './components/Hero.js'
import QuickBooking from './components/QuickBooking.jsx'
import FleetPreview from '@/app/components/FleetPreview.jsx'


export default function Home() {
  return (
    <div>
      <div className="p-12">
        <Hero/>
        <QuickBooking/>
        <FleetPreview/>
        <Reviews autoScroll={true} autoScrollInterval={500} />
      </div>
    </div>
  )
}
