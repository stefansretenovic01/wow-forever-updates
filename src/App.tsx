import { BuyMeACoffee } from '@/components/BuyMeACoffee'
import { DataWarning } from '@/components/DataWarning'
import { Nav } from '@/components/Nav'
import { TooltipProvider } from '@/components/ui/Tooltip'
import { Calculator } from '@/pages/Calculator'
import { Feedback } from '@/pages/Feedback'
import { Home } from '@/pages/Home'
import { HashRouter, Route, Routes } from 'react-router'

export default function App() {
  return (
    // Hash routing: the site is a static bundle, so deep links have to resolve
    // without any server rewrite rules.
    <HashRouter>
      <TooltipProvider delayDuration={200} skipDelayDuration={300}>
        <Nav />
        {/* Outside the sticky header, so it scrolls away instead of pinning. */}
        <DataWarning />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/feedback" element={<Feedback />} />
            {/* The ranks segment is optional so `/druid` is a clean empty build. */}
            <Route path="/:classId" element={<Calculator />} />
            <Route path="/:classId/:ranks" element={<Calculator />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Outside <main> and last in the DOM: a fixed corner button is not
            page content, and this keeps it out of the tab order until the end. */}
        <BuyMeACoffee />
      </TooltipProvider>
    </HashRouter>
  )
}
