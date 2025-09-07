import React from 'react'

function Contact() {
  return (
   <>
   
  
    <div
      className="relative flex min-h-screen mt-16  flex-col bg-gray-50 overflow-x-hidden"
      style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}
    >
      

      {/* Main */}
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Left: Info */}
            <div className="flex flex-col">
              <div className="mb-8">
                <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl">
                  Contact Us
                </h2>
                <p className="mt-4 max-w-2xl text-lg text-gray-600">
                  We're here to help! If you have any questions or need
                  assistance, please reach out to us using the form below or
                  contact us directly.
                </p>
              </div>
              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-500/10 text-primary-500">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Email
                    </h3>
                    <p className="text-gray-600">
                      Our support team will get back to you within 24 hours.
                    </p>
                    <a
                      href="mailto:support@rationcard.com"
                      className="font-medium text-primary-500 hover:text-primary-600"
                    >
                      support@rationcard.com
                    </a>
                  </div>
                </div>
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-500/10 text-primary-500">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Phone
                    </h3>
                    <p className="text-gray-600">Mon-Fri from 9am to 5pm.</p>
                    <a
                      href="tel:+919876543210"
                      className="font-medium text-primary-500 hover:text-primary-600"
                    >
                      +91-9876543210
                    </a>
                  </div>
                </div>
                {/* Office */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-500/10 text-primary-500">
                    <span className="material-symbols-outlined">
                      location_on
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Office
                    </h3>
                    <p className="text-gray-600">
                      123 Ration Lane, Food Security City, India
                    </p>
                    <a
                      href="#"
                      className="font-medium text-primary-500 hover:text-primary-600"
                    >
                      Get directions
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    className="mt-1 block w-full h-12 px-4 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="mt-1 block w-full h-12 px-4 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Enter the subject"
                    className="mt-1 block w-full h-12 px-4 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Enter your message"
                    className="mt-1 block w-full p-4 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="flex w-full h-12 items-center justify-center rounded-md bg-primary-500 px-6 text-base font-semibold text-white shadow-sm hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-6 gap-y-4"
          >
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
              Home
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
              About
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
              Services
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
              Contact
            </a>
          </nav>
          <p className="mt-10 text-center text-xs text-gray-500">
            © 2024 Ration Card System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>


   
   </>
  )
}

export default Contact
