import { ArrowRight } from './icons.jsx'

// `href` defaults to the signup section on the homepage. Pass a full URL to
// send the button off-site instead; those open in a new tab and carry noopener.
export default function CtaBanner({ title, text, cta, href = '/' }) {
  const external = /^https?:\/\//i.test(href)

  return (
    <section className="section">
      <div className="container">
        <div className="cta-banner reveal">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          {external ? (
            <a className="btn btn-light" href={href} target="_blank" rel="noopener noreferrer">
              {cta} <ArrowRight />
            </a>
          ) : (
            <a className="btn btn-light" href={href} data-scroll="#register">
              {cta} <ArrowRight />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
