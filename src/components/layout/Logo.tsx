import { Link } from 'react-router-dom'
import { brand } from '../../assets'
import { site } from '../../config/site'

/** SPC's full logo lockup, linking home. Set its height where it is used; the width follows. White grounds only. */
export function Logo({ className, imgClassName }: { className?: string; imgClassName?: string }) {
  return (
    <Link to="/" className={className} aria-label={`${site.name}, home`}>
      <img src={brand.logoOfficial} alt="" className={imgClassName} width={576} height={363} />
    </Link>
  )
}
