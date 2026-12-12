import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap store-intro store-intro--center">
      <div className="store-intro-text">
        <h1>This page <span>got lost.</span></h1>
        <p>It does not exist, or the Template was removed.</p>
      </div>
      <Link className="btn btn--navy" href="/">Browse the templates</Link>
    </section>
  )
}
