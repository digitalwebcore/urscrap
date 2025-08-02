import React from "react";
import Image from "next/image";
import Link from "next/link";

function AboutUs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#eea62b] to-[#f5b942] py-20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-black mb-6">
            About{" "}
            <span className="bg-black text-[#eea62b] px-4 py-2 rounded-full inline-block">
              URSCRAP
            </span>
          </h1>
          <p className="text-black text-lg md:text-xl font-medium max-w-4xl mx-auto leading-relaxed">
            Leading the Future of Scrap Trading Online - India's most trusted platform 
            with 10+ years of experience and 50,000+ successful deals
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        
        {/* Who We Are */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Who We Are
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                URSCRAP is a privately owned enterprise dedicated to creating a digital ecosystem 
                that connects buyers and sellers of various types of scrap, including industrial 
                scrap, ferrous and non-ferrous metals, e-waste, paper, plastic, and more.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                We started our journey with a single aim: to revolutionize the traditional scrap 
                business by making it transparent, accessible, and reliable. Today, with a 
                decade-long legacy spanning the entire Indian subcontinent, our vision has become reality.
              </p>
            </div>
            <div className="bg-[#eea62b] p-8 rounded-2xl">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-black mb-2">10+</div>
                <div className="text-black font-semibold mb-4">Years Experience</div>
                <div className="text-4xl md:text-5xl font-bold text-black mb-2">50,000+</div>
                <div className="text-black font-semibold">Successful Deals</div>
              </div>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="mb-16 bg-gray-50 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 text-center">
            What We Do
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8 text-center max-w-4xl mx-auto">
            We operate a state-of-the-art online platform that allows scrap traders, industrial units, 
            manufacturing companies, small businesses, and individuals to buy and sell scrap with complete confidence.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Ferrous Scrap", items: "Iron, Steel, etc." },
              { title: "Non-Ferrous Scrap", items: "Copper, Brass, Aluminum, Zinc, Lead" },
              { title: "Electronic Waste", items: "E-Waste & Components" },
              { title: "Industrial Scrap", items: "Machinery & Equipment" },
              { title: "Plastic Scrap", items: "All Types of Plastics" },
              { title: "Paper Scrap", items: "Paper & Cardboard" },
              { title: "Auto Scrap", items: "Automobile & Battery" },
              { title: "Construction Waste", items: "Demolition Materials" }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border-l-4 border-[#eea62b] hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-black mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.items}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-12 text-center">
            Why Choose URSCRAP
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "10+ Years Experience",
                description: "Decade-long presence with in-depth knowledge of market trends, quality assessment, and compliance."
              },
              {
                title: "Nationwide Network",
                description: "Serving clients from every state and union territory of India with timely service and competitive pricing."
              },
              {
                title: "50,000+ Successful Deals",
                description: "High satisfaction rate and repeat clients testament to our professionalism and integrity."
              },
              {
                title: "Verified Users",
                description: "Strict verification process for all buyers and sellers ensuring safe and transparent trade."
              },
              {
                title: "Real-Time Pricing",
                description: "Live price updates from markets across India helping users make profitable decisions."
              },
              {
                title: "Quality Assurance",
                description: "On-site and digital inspection services to evaluate quality and quantity of scrap."
              },
              {
                title: "Logistics Support",
                description: "Doorstep pickup and delivery services across India for single transactions to bulk consignments."
              },
              {
                title: "Secure Payments",
                description: "Swift processing through secure gateways with payment protection for both parties."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-[#eea62b]">
                <h3 className="font-bold text-black mb-3 text-lg">{feature.title}</h3>
                <p className="text-gray-700 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-[#eea62b] p-8 rounded-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Our Mission</h2>
              <ul className="space-y-3 text-black">
                <li className="flex items-start">
                  <span className="bg-black text-[#eea62b] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                  Bringing transparency to scrap pricing and valuation
                </li>
                <li className="flex items-start">
                  <span className="bg-black text-[#eea62b] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                  Reducing dependency on middlemen and unregulated practices
                </li>
                <li className="flex items-start">
                  <span className="bg-black text-[#eea62b] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                  Promoting eco-friendly and responsible recycling
                </li>
                <li className="flex items-start">
                  <span className="bg-black text-[#eea62b] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">✓</span>
                  Empowering businesses through tech-enabled trading platform
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-900 p-8 rounded-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-[#eea62b] mb-6">Our Vision</h2>
              <p className="text-white leading-relaxed mb-4">
                We envision becoming India's No.1 digital marketplace for scrap trading — 
                a platform where trade happens in real time, without boundaries, and with complete trust.
              </p>
              <p className="text-gray-300 leading-relaxed">
                As we continue to grow, we aim to integrate blockchain for trade verification, 
                AI-based quality inspection, and international trade capabilities.
              </p>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="mb-16 bg-gradient-to-r from-gray-50 to-[#fef7e7] rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Meet Our Founder</h2>
            <div className="w-32 h-1 bg-[#eea62b] mx-auto rounded"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-black mb-2">Raj Makwana</h3>
              <p className="text-[#eea62b] font-semibold text-lg">Founder & Owner</p>
            </div>
            
            <p className="text-gray-700 text-lg leading-relaxed text-center">
              Raj Makwana, a seasoned entrepreneur and industry expert, founded URSCRAP with a clear goal — 
              to bring modernization, transparency, and trust to the traditional scrap industry. With a strong 
              background in logistics and material recovery, Raj has been instrumental in shaping the company's 
              growth and reputation, transforming it from a local scrap business into a nationwide brand known 
              for integrity, innovative services, and commitment to customer success.
            </p>
          </div>
        </section>

        {/* Company Info */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Company Information</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full text-sm font-bold mr-4">📍</span>
                  <div>
                    <p className="font-semibold text-black">Headquarters</p>
                    <p className="text-gray-700">4, Near Shreeji Complex, Railnagar Main Road, Railnagar-2, Rajkot-360001, Gujarat, India</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full text-sm font-bold mr-4">📞</span>
                  <div>
                    <p className="font-semibold text-black">Phone</p>
                    <p className="text-gray-700">+91-9428989356</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full text-sm font-bold mr-4">✉️</span>
                  <div>
                    <p className="font-semibold text-black">Email</p>
                    <p className="text-gray-700">info@urscrap.com | info.urscrap@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <span className="bg-[#eea62b] text-black px-3 py-1 rounded-full text-sm font-bold mr-4">🌐</span>
                  <div>
                    <p className="font-semibold text-black">Website</p>
                    <p className="text-gray-700">www.urscrap.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Our Clients</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Manufacturing Units",
                  "Automobile Workshops", 
                  "Construction Companies",
                  "Government & PSU",
                  "MSMEs",
                  "Educational Institutions",
                  "E-Waste Recyclers",
                  "Scrap Traders",
                  "Hospitals & Labs",
                  "Residential Societies"
                ].map((client, index) => (
                  <div key={index} className="bg-[#eea62b] text-black px-3 py-2 rounded-lg text-center font-medium text-sm">
                    {client}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability */}
        <section className="mb-16 bg-green-50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Sustainability Commitment
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              We are committed to building a greener India by encouraging responsible recycling 
              and minimizing landfill waste. Every deal we facilitate helps:
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-xl">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="font-bold text-black mb-2">Reduce Pollution</h3>
              <p className="text-gray-700">Minimize environmental pollution through responsible recycling</p>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="font-bold text-black mb-2">Conserve Resources</h3>
              <p className="text-gray-700">Help conserve natural resources for future generations</p>
            </div>
            <div className="bg-white p-6 rounded-xl">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="font-bold text-black mb-2">Circular Economy</h3>
              <p className="text-gray-700">Support India's transition to a circular economy model</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-gradient-to-r from-[#eea62b] to-[#f5b942] rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Join India's Largest Scrap Trading Community
          </h2>
          <p className="text-black text-lg mb-8 max-w-2xl mx-auto">
            Whether you're a buyer or a seller, small business or large enterprise, 
            join our platform and become part of India's most reliable scrap trading community.
          </p>
          
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            {[
              "Register for Free",
              "List Your Scrap", 
              "Get Real-time Bids",
              "Trade with Confidence"
            ].map((step, index) => (
              <div key={index} className="bg-black text-[#eea62b] px-4 py-3 rounded-full font-semibold">
                ✅ {step}
              </div>
            ))}
          </div>
          
          {/* <Link href="https://www.urscrap.com">
            <button className="bg-black text-[#eea62b] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors">
              Visit www.urscrap.com →
            </button>
          </Link> */}
          
          <div className="mt-8 flex justify-center space-x-6">
            <Link href="https://www.facebook.com/share/1XfZVCv5SQ/" className="text-black hover:text-gray-700 transition-colors">
              Facebook
            </Link>
            <Link href="https://www.instagram.com/urscrap25?utm_source=qr&igsh=MTN6eTFvY2pjY2pzYQ==" className="text-black hover:text-gray-700 transition-colors">
              Instagram  
            </Link>
            <Link href="https://www.linkedin.com/in/urscrap-by-lompire-605a97371/" className="text-black hover:text-gray-700 transition-colors">
              LinkedIn
            </Link>
          </div>
        </section>

        {/* Final Message */}
        <section className="text-center py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
            Join us. Trade smart. Recycle better.
          </h2>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            URSCRAP is more than just a scrap trading platform — it's a movement to reshape 
            the industry with integrity, innovation, and sustainability. With over 10 years 
            of experience, 50,000+ successful transactions, and a pan-India presence, 
            we are your trusted partner in all things scrap.
          </p>
        </section>
      </div>
    </div>
  );
}

export default AboutUs;