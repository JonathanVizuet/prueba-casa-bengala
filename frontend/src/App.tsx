import { NavBar } from './components/layout/NavBar'
import { HeroSection } from './components/sections/HeroSection'
import { EventInfoSection } from './components/sections/EventInfoSection'
import { GallerySection } from './components/sections/GallerySection'
import { RegistrationSection } from './components/sections/RegistrationSection'

function App() {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <EventInfoSection />
      <GallerySection />
      <RegistrationSection />
    </main>
  )
}

export default App