
import Reviews from '@/app/components/Reviews.js'
import Hero from './components/Hero.js'
import FleetPreview from '@/app/components/FleetPreview.jsx'
import PackagePreview from './components/PackagePreview.jsx'


export default function Home() {
  return (
    <div>
      <div className="p-12">
        <Hero/>
        <PackagePreview />
        <FleetPreview/>

        <Reviews autoScroll={true} autoScrollInterval={500} />
      </div>
    </div>
  )
}
