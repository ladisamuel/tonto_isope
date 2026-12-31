import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="wrap sec">
      <p>
        Page not found.{' '}
        <Link className="text-royal underline" to="/">
          Go home
        </Link>
      </p>
    </section>
  )
}
