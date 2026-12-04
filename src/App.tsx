import { lazy, Suspense } from 'react'
import { PinGate } from './components/PinGate'
import './pin.css'

const SiteApp = lazy(() => import('./SiteApp'))

export default function App() {
  return (
    <PinGate>
      <Suspense fallback={<div className="bf-boot" aria-busy="true" aria-label="Loading" />}>
        <SiteApp />
      </Suspense>
    </PinGate>
  )
}
