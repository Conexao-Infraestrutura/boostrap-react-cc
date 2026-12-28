import 'bootstrap/dist/css/bootstrap.min.css';
import AppHeader from './conponents/header';
import AppHero from './conponents/hero';
import AppAbout from './conponents/about';
import AppServices from './conponents/services';
import AppWorks from './conponents/works';
import AppTeams from './conponents/teams';
import AppTestimonials from './conponents/testimonials';
import AppPricing from './conponents/princing';
import AppBlog from './conponents/blog';
import AppContact from './conponents/contac';
import AppFooter from './conponents/footer';
import './App.css'

function App() {
  return (
    <div className="App">
      <header id="header">
        <AppHeader />
      </header>
      <main>
        <AppHero/>
        <AppAbout/>
        <AppServices/>
        <AppWorks/>
        <AppTeams/>
        <AppTestimonials/>
        <AppPricing/>
        <AppBlog/>
        <AppContact/>
      </main>
      <footer id='footer'>
        <AppFooter/>
      </footer>
    </div>
  )
}

export default App
