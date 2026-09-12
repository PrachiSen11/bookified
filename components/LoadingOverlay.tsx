import { LoaderCircle } from 'lucide-react'

function LoadingOverlay() {
  return <div className="loading-wrapper" role="status" aria-live="polite">
    <div className="loading-shadow-wrapper bg-white">
    <div className="loading-shadow"><LoaderCircle className="loading-animation size-10 text-[#663820]" aria-hidden="true" />
    <p className="loading-title">Preparing your book</p>
    </div></div></div>
}

export default LoadingOverlay