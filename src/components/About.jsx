import React from 'react'

function About() {
  return (
   <>

    <div
      className="relative flex min-h-screen flex-col bg-white overflow-x-hidden"
      style={{ fontFamily: '"Public Sans", "Noto Sans", sans-serif' }}
    >
      

      {/* Main Content */}
      <main className="px-40 py-16 flex flex-1 justify-center bg-gray-50">
        <div className="max-w-[960px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <h1 className="text-gray-900 text-5xl font-bold">About Us</h1>
          </div>
          <div className="space-y-12 p-4">
            <section>
              <h2 className="text-3xl  text-gray-900 font-bold mb-4">Our Mission</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                To ensure food security for all citizens by providing access to
                essential commodities at affordable prices. We aim to create a
                transparent and efficient distribution system that reaches every
                eligible beneficiary.
              </p>
            </section>
            <section>
              <h2 className="text-3xl text-gray-900 font-bold mb-4">Our Vision</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                To be a model public distribution system that is responsive to
                the needs of the community, leverages technology for efficiency,
                and maintains the highest standards of integrity and
                accountability.
              </p>
            </section>
            <section>
              <h2 className="text-3xl text-gray-900 font-bold mb-4">
                How We Benefit the Community
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                The PDS plays a crucial role in ensuring food security for
                vulnerable populations. By providing subsidized food grains and
                other essential commodities, it helps to alleviate poverty and
                improve the nutritional status of low-income households.
              </p>
            </section>
            <section>
              <h2 className="text-3xl text-gray-900 font-bold mb-4">Our Commitment</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                We are committed to continuous improvement and innovation in our
                operations. We strive to enhance transparency, accountability,
                and efficiency in the PDS, ensuring that it effectively serves
                the needs of the community.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto py-12 px-8">
          <div className="flex flex-wrap justify-between items-center">
            <div className="flex items-center gap-3 mb-6 md:mb-0">
              <svg
                className="h-8 w-8 text-primary-500"
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z"
                />
              </svg>
              <h2 className="text-xl font-bold">Ration Card System</h2>
            </div>
            <nav className="flex flex-wrap justify-center gap-6">
              <a className="text-gray-300 hover:text-white" href="#">
                Home
              </a>
              <a className="text-gray-300 hover:text-white" href="#">
                About Us
              </a>
              <a className="text-gray-300 hover:text-white" href="#">
                Contact Us
              </a>
              <a className="text-gray-300 hover:text-white" href="#">
                Privacy Policy
              </a>
            </nav>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 text-base">
              © 2024 Ration Card System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>


   </>
  )
}

export default About
