import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { CustomCursor } from './components/CustomCursor'
import { HeroSection } from './components/HeroSection'
import { CravingIntroSection } from './components/CravingIntroSection'
import { FriedChickenShowcase } from './components/FriedChickenShowcase'
import { PizzaShowcase } from './components/PizzaShowcase'
import { BurgerShowcase } from './components/BurgerShowcase'
import { DrinksShowcase } from './components/DrinksShowcase'
import { WrapSandwichShowcase } from './components/WrapSandwichShowcase'
import { MenuSection } from './components/MenuSection'
import { LocationSection } from './components/LocationSection'
import { Footer } from './components/Footer'

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState('fried-chicken')
  const [motionPaused, setMotionPaused] = useState(false)

  const handleJumpToMenu = (categoryId) => {
    setActiveCategoryId(categoryId)
    const menuEl = document.getElementById('menu')
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className="min-h-screen bg-[#F5F1E9] text-[#171717] overflow-x-clip">
        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:border-2 focus:border-[#171717] focus:bg-[#F5C51B] focus:px-4 focus:py-2 focus:font-bold focus:text-[#171717]"
        >
          Skip to menu
        </a>

        <ScrollProgress />
        <CustomCursor enabled={!motionPaused} />
        <Navbar
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((prev) => !prev)}
        />

        <main>
          <HeroSection motionPaused={motionPaused} />
          <CravingIntroSection
            motionPaused={motionPaused}
            onSelectCategory={setActiveCategoryId}
          />
          <FriedChickenShowcase onJumpToMenu={handleJumpToMenu} />
          <PizzaShowcase onJumpToMenu={handleJumpToMenu} />
          <BurgerShowcase onJumpToMenu={handleJumpToMenu} />
          <DrinksShowcase onJumpToMenu={handleJumpToMenu} />
          <WrapSandwichShowcase onJumpToMenu={handleJumpToMenu} />
          <MenuSection
            activeCategoryId={activeCategoryId}
            onSelectCategory={setActiveCategoryId}
          />
          <LocationSection />
        </main>

        <Footer onSelectCategory={setActiveCategoryId} />
      </div>
    </MotionConfig>
  )
}
