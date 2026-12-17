
import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

const listings = [
  {
    id: 1,
    name: 'Kashshear Styles',
    type: 'Independent Barber',
    location: 'Dorchester, Boston',
    services: ['Haircut', 'Skin Fade', 'Beard Trim'],
    startingPrice: 30,
    rating: 4.9,
  },
  {
    id: 2,
    name: 'Downtown Grooming Co.',
    type: 'Barbershop',
    location: 'Downtown Boston',
    services: ['Haircut', 'Hot Towel Shave'],
    startingPrice: 35,
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Precision Cuts Boston',
    type: 'Independent Barber',
    location: 'Roxbury, Boston',
    services: ['Skin Fade', 'Beard Trim'],
    startingPrice: 25,
    rating: 4.7,
  },
  {
    id: 4,
    name: 'The Classic Barbershop',
    type: 'Barbershop',
    location: 'South End, Boston',
    services: ['Haircut', 'Beard Trim', 'Hot Towel Shave'],
    startingPrice: 30,
    rating: 4.9,
  },
]

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedListing, setSelectedListing] = useState(null)

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = [
      listing.name,
      listing.location,
      listing.type,
      ...listing.services,
    ]
      .join(' ')
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesType =
      selectedType === 'All' || listing.type === selectedType

    return matchesSearch && matchesType
  })

  return (
    <main className="app">
      <header className="navBar">
        <a href="#home" className="logo">
          KASHSHEAR <span>STYLES</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#discover">Find a Barber</a>
          <a href="#discover">Barbershops</a>
        </nav>

        <a href="#join" className="nav-book-btn">
          JOIN THE PLATFORM
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">THE BARBER MARKETPLACE</p>

          <h1>
            FIND YOUR CUT.
            <br />
            OWN YOUR STYLE.
          </h1>

          <p className="hero-description">
            Discover independent barbers and professional barbershops.
            Find your next barber and book your next appointment.
          </p>

          <a href="#discover" className="primary-btn">
            FIND YOUR BARBER
          </a>
        </div>

        <div className="hero-image">
          <img src={heroImg} alt="Kashshear Styles barbering" />
        </div>
      </section>

      <section className="marketplace" id="discover">
        <div className="section-heading">
          <p className="eyebrow">BOSTON, MASSACHUSETTS</p>
          <h2>DISCOVER YOUR BARBER</h2>
          <p>
            Search local professionals and find the right fit for your style.
          </p>
        </div>

        <div className="search-panel">
          <input
            type="search"
            placeholder="Search barber, neighborhood, or service..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search barbers, neighborhoods, or services"
          />

          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
            aria-label="Filter by business type"
          >
            <option value="All">All Professionals</option>
            <option value="Independent Barber">Independent Barbers</option>
            <option value="Barbershop">Barbershops</option>
          </select>
        </div>

        <div className="listing-count">
          SHOWING {filteredListings.length} RESULTS
        </div>

        <div className="listing-grid">
          {filteredListings.length > 0 ? (
            filteredListings.map((listing) => (
              <article className="listing-card" key={listing.id}>
                <div className="listing-top">
                  <span className="listing-type">{listing.type}</span>
                  <span className="listing-rating">
                    ★ {listing.rating}
                  </span>
                </div>

                <h3>{listing.name}</h3>

                <p className="listing-location">
                  {listing.location}
                </p>

                <div className="listing-services">
                  {listing.services.map((service) => (
                    <span key={service}>{service}</span>
                  ))}
                </div>

                <div className="listing-bottom">
                  <p>
                    Starting at <strong>${listing.startingPrice}</strong>
                  </p>

                  <button
                    className="service-btn"
                    onClick={() => setSelectedListing(listing)}
                  >
                    VIEW PROFILE
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="no-results">
              <h3>No matching professionals found.</h3>
              <p>Try another neighborhood, service, or search term.</p>
            </div>
          )}
        </div>
      </section>

      {selectedListing && (
        <section className="profile-preview">
          <div className="profile-preview-content">
            <button
              className="close-profile"
              onClick={() => setSelectedListing(null)}
            >
              CLOSE ×
            </button>

            <p className="eyebrow">PROFESSIONAL PROFILE</p>
            <h2>{selectedListing.name}</h2>
            <p>{selectedListing.type}</p>
            <p>{selectedListing.location}</p>
            <p>Starting at ${selectedListing.startingPrice}</p>

            <h3>Services</h3>
            <ul>
              {selectedListing.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>

            <p className="profile-note">
              Appointment booking will be connected in our next development
              phase.
            </p>
          </div>
        </section>
      )}

      <section className="join-section" id="join">
        <p className="eyebrow">GROW YOUR BUSINESS</p>
        <h2>ARE YOU A BARBER OR SHOP OWNER?</h2>
        <p>
          Build your professional presence and connect with customers
          searching for their next barber.
        </p>

        <button
          className="primary-btn"
          onClick={() => alert('Barber and shop registration is coming soon!')}
        >
          JOIN KASHSHEAR STYLES
        </button>
      </section>

      <footer className="footer">
        <h3>KASHSHEAR STYLES</h3>
        <p>Connecting barbers. Elevating the craft.</p>
        <p>© 2026 Kashshear Styles. All Rights Reserved.</p>
      </footer>
    </main>
  )
}

export default App
