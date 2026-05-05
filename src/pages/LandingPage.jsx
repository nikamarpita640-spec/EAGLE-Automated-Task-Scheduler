import { useNavigate } from 'react-router-dom'
import Navbar   from '../components/landing/Navbar'
import Hero     from '../components/landing/Hero'
import Features from '../components/landing/Features'
import { KickStart, Categories, Footer } from '../components/landing/Sections'

export default function LandingPage() {
  const navigate = useNavigate()
  const goLogin  = () => navigate('/login')

  return (
    <div style={{ animation: 'pageIn .4s ease both' }}>
      <Navbar  onLogin={goLogin} />
      <Hero    onLogin={goLogin} />
      <Features />
      <KickStart />
      <Categories />
      <Footer />
    </div>
  )
}
