// Shared header (was itis3135/components/header.html).
// The four pages rebuilt here link locally; the rest still point to the live itis3135 site.
// JSX drops whitespace at the end of a line, so each divider is followed by {' '} to keep "a | b" spaced.
const LIVE = 'https://encryptidhh.github.io/itis3135/'

function Header() {
  return (
    <header>
      <h1>Hanniel Holness&apos;s Honorable Hummingbird | ITIS3135</h1>
      <nav>
        <a href="index.html">Home</a> |{' '}
        <a href="introduction.html">Introduction</a> |{' '}
        <a href="contract.html">Contract</a> |{' '}
        <a href="about.html">About</a> |{' '}
        <a href={`${LIVE}survey.html`}>Survey</a> |{' '}
        <a href={`${LIVE}cards.html`}>Cards</a> |{' '}
        <a href={`${LIVE}inventory.html`}>Inventory</a> |{' '}
        <a href={`${LIVE}documentation.html`}>Documentation</a> |{' '}
        <a href={`${LIVE}product.html`}>Product</a> |{' '}
        <a href={`${LIVE}website_evaluations.html`}>Evaluations</a> |{' '}
        <a href={`${LIVE}pictures.html`}>Pictures</a>
      </nav>
      <div className="logo-container">
        <figure className="logo-figure">
          <img src="images/humming-bird.png" width="200" height="200" alt="Hanniel's Honorable Hummingbird Mascot" className="figure" />
        </figure>
      </div>
      <nav>
        <a href={`${LIVE}hobby/index.html`}>Hobby Site (Midterm)</a> |{' '}
        <a href={`${LIVE}introduction_form.html`}>Introduction Form</a> |{' '}
        <a href={`${LIVE}honorablehummingbird/index.html`}>Mascot Site (Final)</a> |{' '}
        <a href="index.html">React3</a>
      </nav>
    </header>
  )
}

export default Header
