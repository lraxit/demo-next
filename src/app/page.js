
import Reviews from '@/app/components/Reviews.js'
import Hero from './components/Hero.js'
import FleetPreview from '@/app/components/FleetPreview.jsx'
import {PackagePreview} from './components/PackagePreview.jsx'
import { PackageHeader, PackageQuestion} from './components/PackageShared.jsx'


export default function Home() {
  return (
    <div>
      <div className="sd:p-1 lg:p-12">
        <Hero/>
        <PackageHeader />
        <PackagePreview />

        <PackageQuestion />
        <FleetPreview/>

        <Reviews autoScroll={true} autoScrollInterval={500} />
      </div>
    </div>
  )
}
