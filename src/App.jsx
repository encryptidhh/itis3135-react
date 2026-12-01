import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Introduction from './pages/Introduction.jsx'
import Contract from './pages/Contract.jsx'
import About from './pages/About.jsx'

// Each HTML page sets data-page on #root; that picks which page component renders.
const pages = {
  home: Home,
  introduction: Introduction,
  contract: Contract,
  about: About,
}

function App({ page }) {
  const Page = pages[page] ?? Home

  return (
    <>
      <Header />
      <Page />
      <Footer />
    </>
  )
}

export default App
