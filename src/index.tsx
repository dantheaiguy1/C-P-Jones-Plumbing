import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files from public directory
app.use('/static/*', serveStatic({ root: './public' }))

// API routes
app.get('/api/quote', (c) => {
  return c.json({ 
    message: 'Quote request received',
    phone: '07844 363000',
    email: 'info@cpjonesplumbing.co.uk'
  })
})

// Homepage
app.get('/', (c) => {
  return c.html(
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* SEO Metadata */}
        <title>C P Jones Plumbing | Eastbourne's Trusted Plumbers Since 2007 | 10/10 Checkatrade</title>
        <meta name="description" content="10/10 Checkatrade (127 reviews) | Eastbourne's most trusted plumbing & building specialists. Bathrooms, extensions, emergency repairs. Est. 2007. Call 07844 363000 for free quote." />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="C P Jones Plumbing | Eastbourne's Most Trusted Plumbers | 10/10 Checkatrade" />
        <meta property="og:description" content="18 years serving East Sussex. 127 five-star reviews. Bathrooms, extensions, emergency repairs. Call 07844 363000." />
        <meta property="og:image" content="/static/hero-bathroom.jpg" />
        <meta property="og:type" content="business.business" />
        
        {/* Schema Markup */}
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "Plumber",
            "name": "C P Jones Plumbing Ltd",
            "image": "/static/hero-bathroom.jpg",
            "telephone": "07844363000",
            "email": "info@cpjonesplumbing.co.uk",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "20 Ashburnham Road",
              "addressLocality": "Eastbourne",
              "addressRegion": "East Sussex",
              "postalCode": "BN21 2HX",
              "addressCountry": "GB"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "50.7685",
              "longitude": "0.2746"
            },
            "priceRange": "££",
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              "opens": "00:00",
              "closes": "23:59"
            },
            "sameAs": [
              "https://www.facebook.com/CPJonesPlumbing/",
              "https://www.checkatrade.com/trades/cpjonesplumbing"
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "9.93",
              "bestRating": "10",
              "worstRating": "1",
              "ratingCount": "127"
            },
            "foundingDate": "2007",
            "areaServed": {
              "@type": "GeoCircle",
              "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": "50.7685",
                "longitude": "0.2746"
              },
              "geoRadius": "20000"
            }
          }
        `}</script>
        
        {/* Fonts & Styles */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <script src="https://cdn.tailwindcss.com"></script>
        <script>{`
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'primary-teal': '#0D9488',
                  'secondary-amber': '#F59E0B',
                  'accent-charcoal': '#374151',
                }
              }
            }
          }
        `}</script>
        
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Inter', sans-serif;
            color: #1F2937;
            background: #F9FAFB;
          }
          
          /* Hero Section */
          .hero {
            position: relative;
            min-height: 600px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            color: white;
            padding: 2rem;
            overflow: hidden;
          }
          
          .hero-bg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: 0;
          }
          
          .hero-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 1;
          }
          
          .hero-content {
            position: relative;
            z-index: 2;
          }
          
          .hero h1 {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 1rem;
            line-height: 1.2;
          }
          
          .hero p {
            font-size: 1.25rem;
            margin-bottom: 2rem;
            max-width: 800px;
            margin-left: auto;
            margin-right: auto;
          }
          
          .btn-primary {
            background: #F59E0B;
            color: white;
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            font-weight: 600;
            text-decoration: none;
            display: inline-block;
            margin: 0.5rem;
            transition: all 0.3s;
          }
          
          .btn-primary:hover {
            background: #D97706;
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
          }
          
          .btn-secondary {
            background: transparent;
            color: white;
            padding: 1rem 2rem;
            border: 2px solid white;
            border-radius: 0.5rem;
            font-weight: 600;
            text-decoration: none;
            display: inline-block;
            margin: 0.5rem;
            transition: all 0.3s;
          }
          
          .btn-secondary:hover {
            background: white;
            color: #0D9488;
          }
          
          /* Trust Bar */
          .trust-bar {
            background: white;
            padding: 1rem;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            position: sticky;
            top: 0;
            z-index: 100;
          }
          
          .trust-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
            font-weight: 600;
          }
          
          /* Sections */
          section {
            padding: 4rem 2rem;
          }
          
          .container {
            max-width: 1200px;
            margin: 0 auto;
          }
          
          h2 {
            font-size: 2.5rem;
            font-weight: 700;
            text-align: center;
            margin-bottom: 3rem;
            color: #0D9488;
          }
          
          /* Service Cards */
          .service-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
          }
          
          .service-card {
            background: white;
            border-radius: 1rem;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            transition: transform 0.3s;
          }
          
          .service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(13, 148, 136, 0.2);
          }
          
          .service-card img {
            width: 100%;
            height: 250px;
            object-fit: cover;
          }
          
          .service-content {
            padding: 1.5rem;
          }
          
          .service-content h3 {
            font-size: 1.5rem;
            font-weight: 700;
            margin-bottom: 1rem;
            color: #374151;
          }
          
          .service-list {
            list-style: none;
            margin-top: 1rem;
          }
          
          .service-list li {
            padding: 0.5rem 0;
            color: #6B7280;
          }
          
          .service-list li:before {
            content: "✓ ";
            color: #0D9488;
            font-weight: bold;
            margin-right: 0.5rem;
          }
          
          /* Testimonials */
          .testimonial-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
          }
          
          .testimonial {
            background: white;
            padding: 2rem;
            border-radius: 1rem;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          }
          
          .stars {
            color: #F59E0B;
            font-size: 1.25rem;
            margin-bottom: 1rem;
          }
          
          .testimonial p {
            font-style: italic;
            margin-bottom: 1rem;
            line-height: 1.6;
          }
          
          .reviewer {
            font-weight: 600;
            color: #374151;
          }
          
          /* About Section */
          .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
            align-items: center;
          }
          
          .about-image {
            border-radius: 1rem;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          }
          
          .about-image img {
            width: 100%;
            height: auto;
            display: block;
          }
          
          .credentials {
            margin-top: 1.5rem;
          }
          
          .credentials li {
            padding: 0.5rem 0;
            list-style: none;
          }
          
          .credentials li:before {
            content: "✓ ";
            color: #0D9488;
            font-weight: bold;
            margin-right: 0.5rem;
          }
          
          /* Footer */
          footer {
            background: #374151;
            color: #D1D5DB;
            padding: 3rem 2rem 1rem;
          }
          
          .footer-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            max-width: 1200px;
            margin: 0 auto 2rem;
          }
          
          footer h3 {
            color: white;
            font-size: 1.25rem;
            margin-bottom: 1rem;
          }
          
          footer a {
            color: #D1D5DB;
            text-decoration: none;
            display: block;
            padding: 0.25rem 0;
          }
          
          footer a:hover {
            color: #F59E0B;
          }
          
          .copyright {
            text-align: center;
            padding-top: 2rem;
            border-top: 1px solid #4B5563;
            font-size: 0.875rem;
          }
          
          /* Responsive */
          @media (max-width: 768px) {
            .hero h1 {
              font-size: 2rem;
            }
            
            .hero p {
              font-size: 1rem;
            }
            
            .about-grid {
              grid-template-columns: 1fr;
            }
            
            .trust-bar .container {
              flex-wrap: wrap;
              justify-content: center;
            }
          }
        `}</style>
      </head>
      
      <body>
        {/* Hero Section */}
        <section class="hero">
          <img src="/static/hero-bathroom.jpg" alt="Luxury bathroom renovation" class="hero-bg" />
          <div class="hero-overlay"></div>
          <div class="hero-content">
            <h1>Eastbourne's Most Trusted<br/>Plumbing & Building Specialists</h1>
            <p>18 years serving East Sussex | 10/10 Checkatrade (127 reviews) | From leaky taps to full bathroom refurbishments & home extensions</p>
            <div>
              <a href="tel:07844363000" class="btn-primary">
                <i class="fas fa-phone"></i> Call Now: 07844 363000
              </a>
              <a href="#contact" class="btn-secondary">Get Your Free Quote</a>
            </div>
          </div>
        </section>
        
        {/* Trust Bar */}
        <div class="trust-bar">
          <div class="container" style="display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap;">
            <div class="trust-item">
              <i class="fas fa-trophy" style="color: #F59E0B;"></i>
              <span>10/10 Checkatrade (127 Reviews)</span>
            </div>
            <div class="trust-item">
              <i class="fas fa-check-circle" style="color: #0D9488;"></i>
              <span>Gas Safe Registered</span>
            </div>
            <div class="trust-item">
              <i class="fas fa-futbol" style="color: #0D9488;"></i>
              <span>Proud Sponsor: Eastbourne United AFC</span>
            </div>
            <div class="trust-item">
              <i class="fas fa-clock" style="color: #F59E0B;"></i>
              <span>24/7 Emergency Callout</span>
            </div>
          </div>
        </div>
        
        {/* About Section */}
        <section id="about">
          <div class="container">
            <div class="about-grid">
              <div class="about-image">
                <img src="/static/owner-chris.jpg" alt="Chris Jones owner of C P Jones Plumbing Eastbourne" />
              </div>
              <div>
                <h2 style="text-align: left;">Trusted Since 2007 – Built on Old-Fashioned Values</h2>
                <p style="margin-bottom: 1rem; line-height: 1.8;">
                  Since establishing C P Jones Plumbing in 2007, owner Chris Jones has built Eastbourne's most trusted plumbing and building company through reliability, courtesy, and exceptional craftsmanship.
                </p>
                <p style="margin-bottom: 1rem; line-height: 1.8;">
                  With 127 five-star Checkatrade reviews and 18 years serving East Sussex, we're the team homeowners rely on for everything from emergency leak repairs to complete bathroom renovations and home extensions.
                </p>
                <p style="margin-bottom: 1rem; line-height: 1.8;">
                  Our fully qualified and insured team takes pride in treating your home as if it were our own—arriving on time, working efficiently, and leaving every job site spotless.
                </p>
                <p style="line-height: 1.8;">
                  As proud sponsors of Eastbourne United AFC, we're deeply rooted in the local community and committed to delivering value that keeps customers coming back.
                </p>
                
                <ul class="credentials">
                  <li>Established 2007 (18+ years experience)</li>
                  <li>10/10 Checkatrade rating (127 reviews)</li>
                  <li>City & Guilds qualified</li>
                  <li>Gas Safe registered team</li>
                  <li>Fully insured & Checkatrade vetted</li>
                  <li>Free estimates & competitive pricing</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        {/* Services Section */}
        <section id="services" style="background: linear-gradient(180deg, #F0FDFA 0%, #F9FAFB 100%);">
          <div class="container">
            <h2>Our Services</h2>
            <div class="service-grid">
              
              {/* Card 1: Bathrooms */}
              <div class="service-card">
                <img src="/static/service-bathroom.jpg" alt="Luxury bathroom renovation by C P Jones Plumbing" />
                <div class="service-content">
                  <h3><i class="fas fa-bath" style="color: #0D9488; margin-right: 0.5rem;"></i>Complete Bathroom Services</h3>
                  <p>From initial design concepts to final tile grouting, we handle every aspect of your bathroom transformation. Specialising in wet rooms, disabled bathrooms, power showers, and luxury refurbishments.</p>
                  <ul class="service-list">
                    <li>Bathroom design & planning</li>
                    <li>Full refurbishments</li>
                    <li>Wet room installation</li>
                    <li>Disabled bathrooms</li>
                    <li>Tiling (floor & wall)</li>
                    <li>Shower & bath fitting</li>
                  </ul>
                </div>
              </div>
              
              {/* Card 2: Extensions */}
              <div class="service-card">
                <img src="/static/service-extension.jpg" alt="Home extension construction by C P Jones Plumbing" />
                <div class="service-content">
                  <h3><i class="fas fa-home" style="color: #F59E0B; margin-right: 0.5rem;"></i>Home Extensions & Conversions</h3>
                  <p>Expand your living space with our full building services. We manage extensions, garage conversions, loft work, and complete refurbishments from planning to final inspection.</p>
                  <ul class="service-list">
                    <li>House extensions</li>
                    <li>Garage conversions</li>
                    <li>Loft conversions</li>
                    <li>Cellar/basement conversions</li>
                    <li>Kitchen extensions</li>
                    <li>Structural work</li>
                  </ul>
                </div>
              </div>
              
              {/* Card 3: Plumbing & Heating */}
              <div class="service-card">
                <img src="/static/service-plumbing.jpg" alt="Professional plumber installing radiator in Eastbourne" />
                <div class="service-content">
                  <h3><i class="fas fa-wrench" style="color: #0D9488; margin-right: 0.5rem;"></i>Plumbing & Heating Services</h3>
                  <p>Reliable repairs, installations, and emergency callouts. From leaky taps to full central heating systems, our Gas Safe registered team has you covered 24/7.</p>
                  <ul class="service-list">
                    <li>Emergency repairs (24/7)</li>
                    <li>Leak detection & repair</li>
                    <li>Boiler installation/servicing</li>
                    <li>Central heating systems</li>
                    <li>Radiators & underfloor heating</li>
                    <li>Power flushing</li>
                  </ul>
                </div>
              </div>
              
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section id="testimonials">
          <div class="container">
            <h2>What Our Customers Say</h2>
            <div class="testimonial-grid">
              
              <div class="testimonial">
                <div class="stars">★★★★★</div>
                <p>"Chris and his team have just completed installing our new bathroom and we're absolutely delighted with all of the work from quotation to finish. Outstanding quality. Would highly recommend."</p>
                <p class="reviewer">— Verified Customer, Complete Bathroom Refurbishment, BN8</p>
                <span style="color: #0D9488; font-size: 0.875rem;"><i class="fas fa-check-circle"></i> Checkatrade Verified</span>
              </div>
              
              <div class="testimonial">
                <div class="stars">★★★★★</div>
                <p>"Very impressed with all aspects of work with this company. They were prompt and very efficient in all aspects of dismantling and replacing old with new. They kept to the schedule and cleaned up fully when work was completed."</p>
                <p class="reviewer">— Verified Customer, Bathroom Installation, BN2</p>
                <span style="color: #0D9488; font-size: 0.875rem;"><i class="fas fa-check-circle"></i> Checkatrade Verified</span>
              </div>
              
              <div class="testimonial">
                <div class="stars">★★★★★</div>
                <p>"An amazing company to deal with. Honest and realistic. Fab team of workers. Polite, tidy and passionate about what they do. I will use them a 1000 times over. We love, love our bathroom. Worth every penny."</p>
                <p class="reviewer">— Verified Customer, Complete Bathroom Refurbishment, BN21</p>
                <span style="color: #0D9488; font-size: 0.875rem;"><i class="fas fa-check-circle"></i> Checkatrade Verified</span>
              </div>
              
              <div class="testimonial">
                <div class="stars">★★★★★</div>
                <p>"Chris and his team were amazing. Really high quality finish, very efficient, polite and tidy. Listened to exactly what I wanted and consulted me when there was an issue. Could not rate them highly enough."</p>
                <p class="reviewer">— Verified Customer, Complete Bathroom Refurbishment, RatedPeople</p>
                <span style="color: #0D9488; font-size: 0.875rem;"><i class="fas fa-check-circle"></i> RatedPeople Verified</span>
              </div>
              
              <div class="testimonial">
                <div class="stars">★★★★★</div>
                <p>"First class work. Very quick, clean and all the plumbers were really polite and helpful. Highly recommended."</p>
                <p class="reviewer">— Verified Customer, General Plumbing, BN20</p>
                <span style="color: #0D9488; font-size: 0.875rem;"><i class="fas fa-check-circle"></i> Checkatrade Verified</span>
              </div>
              
              <div class="testimonial">
                <div class="stars">★★★★★</div>
                <p>"We had a new shower unit fitted and a complete run of kitchen units taken out so the floor could be replaced. Both jobs were done on time with the very minimum of disruption. We could not fault the standard of workmanship in any way."</p>
                <p class="reviewer">— Verified Customer, Kitchen & Bathroom Work, BN20</p>
                <span style="color: #0D9488; font-size: 0.875rem;"><i class="fas fa-check-circle"></i> Checkatrade Verified</span>
              </div>
              
            </div>
          </div>
        </section>
        
        {/* Service Area Section */}
        <section id="service-area" style="background: linear-gradient(180deg, #F0FDFA 0%, #F9FAFB 100%);">
          <div class="container">
            <h2>Proudly Serving East Sussex</h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: center;">
              
              <div>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20240.5!2d0.2746!3d50.7685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTDCsDQ2JzA2LjYiTiAwwrAxNiczMjguNiJF!5e0!3m2!1sen!2suk!4v1234567890" 
                  width="100%" 
                  height="400" 
                  style="border:0; border-radius: 1rem;" 
                  allowfullscreen="" 
                  loading="lazy">
                </iframe>
              </div>
              
              <div>
                <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; color: #374151;">Areas We Cover:</h3>
                <ul style="columns: 2; column-gap: 2rem; list-style: none;">
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Eastbourne (BN20, BN21, BN22, BN23)</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Pevensey & Pevensey Bay</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Polegate</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Hailsham</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Seaford</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Newhaven</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Lewes</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Bexhill-on-Sea</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Hastings & St Leonards</li>
                  <li style="padding: 0.5rem 0;"><i class="fas fa-map-marker-alt" style="color: #0D9488; margin-right: 0.5rem;"></i>Battle</li>
                </ul>
                <p style="margin-top: 1.5rem; font-style: italic; color: #6B7280;">Not sure if we cover your area? Give us a call—we're happy to travel for larger projects.</p>
              </div>
              
            </div>
          </div>
        </section>
        
        {/* Final CTA Section */}
        <section id="contact" style="background: linear-gradient(135deg, #0D9488 0%, #374151 100%); color: white; text-align: center;">
          <div class="container">
            <h2 style="color: white;">Ready to Get Started?</h2>
            <p style="font-size: 1.25rem; margin-bottom: 2rem; max-width: 700px; margin-left: auto; margin-right: auto;">
              Whether it's a leaky tap, a dream bathroom, or a full home extension, C P Jones Plumbing delivers trusted craftsmanship backed by 127 five-star reviews.
            </p>
            <div>
              <a href="tel:07844363000" class="btn-primary" style="font-size: 1.25rem;">
                <i class="fas fa-phone"></i> Call Us Now: 07844 363000
              </a>
              <a href="mailto:info@cpjonesplumbing.co.uk" class="btn-secondary" style="font-size: 1.25rem;">
                <i class="fas fa-envelope"></i> Request Your Free Quote
              </a>
            </div>
            <p style="margin-top: 2rem; font-size: 0.875rem; opacity: 0.9;">
              Available for emergency callouts 24/7 | Free estimates | Competitive pricing
            </p>
          </div>
        </section>
        
        {/* Footer */}
        <footer>
          <div class="footer-grid">
            
            {/* Column 1: Business Info */}
            <div>
              <h3>C P Jones Plumbing Ltd</h3>
              <p>20 Ashburnham Road<br/>Eastbourne, East Sussex<br/>BN21 2HX</p>
              <p style="margin-top: 1rem;">
                <strong>Phone:</strong> 07844 363000<br/>
                <strong>Email:</strong> info@cpjonesplumbing.co.uk
              </p>
              <div style="margin-top: 1rem; font-size: 1.5rem;">
                <a href="https://www.facebook.com/CPJonesPlumbing/" target="_blank" style="display: inline-block; margin-right: 1rem;">
                  <i class="fab fa-facebook"></i>
                </a>
                <a href="https://www.checkatrade.com/trades/cpjonesplumbing" target="_blank" style="display: inline-block;">
                  <i class="fas fa-check-circle"></i>
                </a>
              </div>
            </div>
            
            {/* Column 2: Quick Links */}
            <div>
              <h3>Quick Links</h3>
              <a href="#about">About Us</a>
              <a href="#services">Services</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#service-area">Service Areas</a>
              <a href="#contact">Contact</a>
            </div>
            
            {/* Column 3: Certifications */}
            <div>
              <h3>Certifications & Accreditations</h3>
              <ul style="list-style: none;">
                <li style="padding: 0.5rem 0;"><i class="fas fa-check-circle" style="color: #0D9488; margin-right: 0.5rem;"></i>Checkatrade Verified (10/10 rating)</li>
                <li style="padding: 0.5rem 0;"><i class="fas fa-check-circle" style="color: #0D9488; margin-right: 0.5rem;"></i>Gas Safe Registered</li>
                <li style="padding: 0.5rem 0;"><i class="fas fa-check-circle" style="color: #0D9488; margin-right: 0.5rem;"></i>City & Guilds Qualified</li>
                <li style="padding: 0.5rem 0;"><i class="fas fa-check-circle" style="color: #0D9488; margin-right: 0.5rem;"></i>Fully Insured</li>
              </ul>
            </div>
            
          </div>
          
          <div class="copyright">
            <p>© 2025 C P Jones Plumbing Ltd. All rights reserved. | Company No. 08534070 | Built by AI Agency</p>
          </div>
        </footer>
      </body>
    </html>
  )
})

export default app
