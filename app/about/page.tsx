import Image from "next/image"
import Link from "next/link"
// import AdBanner from "@/components/AdBanner" // Removed AdBanner import

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif">About Deborah Emmanuel</h1>
            <p className="mt-4 text-lg text-gray-600">My Journey of Faith, Healing, and Purpose</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Hello, I'm Deborah Funmilayo Emmanuel, and I'm so glad you're here. My journey has been one of profound
                transformation, marked by a deep commitment to faith, healing, and discovering God's purpose for my
                life. I believe every Christian woman carries a unique light within her, meant to shine brightly for His
                glory.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                For years, I navigated life feeling lost and unfulfilled, despite my faith. It was through a personal
                encounter with God's healing power that I began to truly understand what it means to live in freedom and
                purpose. This experience ignited a passion within me to help other women break free from their past,
                embrace their identity in Christ, and walk confidently in the path He has laid out for them.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Through "Light Within Her," I share insights, biblical truths, and practical wisdom gained from my own
                journey and years of studying God's word. My goal is to create a safe, nurturing space where you can
                find encouragement, guidance, and the tools you need to heal from emotional wounds, grow spiritually,
                and step into the fullness of your divine calling.
              </p>
            </div>
            <div className="relative w-full h-80 md:h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/deborah-about.jpg"
                alt="Deborah Emmanuel speaking"
                layout="fill"
                objectFit="cover"
                quality={90}
              />
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-8">My Core Beliefs</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-purple-700 mb-3">Faith-Centered Living</h3>
                <p className="text-gray-600">
                  I believe that a deep relationship with God is the foundation for true healing and purpose.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-purple-700 mb-3">Holistic Healing</h3>
                <p className="text-gray-600">Healing encompasses mind, body, and spirit, all guided by God's grace.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-purple-700 mb-3">Purposeful Action</h3>
                <p className="text-gray-600">
                  Every woman is uniquely gifted and called to make a significant impact for God's kingdom.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-8">What I Offer</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
                <svg
                  className="w-8 h-8 text-purple-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6.253v13.458m0-13.458a4.5 4.5 0 110 9l-3.007 3.007L9.45 18.95l-1.414 1.414M12 6.253a4.5 4.5 0 100 9l3.007 3.007L14.55 18.95l1.414 1.414"
                  ></path>
                </svg>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Inspiring Blog Posts</h3>
                  <p className="text-gray-600">
                    Dive into articles on faith, healing, purpose, and mental wellness, designed to uplift and guide
                    you.
                  </p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
                <svg
                  className="w-8 h-8 text-purple-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14.752 11.168l-3.197 3.197m0 0l-3.197-3.197m3.197 3.197v4.992m-7.5-1.5h15M12 17.25a4.5 4.5 0 110-9 4.5 4.5 0 010 9z"
                  ></path>
                </svg>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Speaking Engagements</h3>
                  <p className="text-gray-600">
                    Book me for your next event to share powerful messages of hope, healing, and purpose.
                  </p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
                <svg
                  className="w-8 h-8 text-purple-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  ></path>
                </svg>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Mentorship & Guidance</h3>
                  <p className="text-gray-600">
                    Personalized support to help you navigate your spiritual journey and achieve your goals.
                  </p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
                <svg
                  className="w-8 h-8 text-purple-600 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6.253v13.458m0-13.458a4.5 4.5 0 110 9l-3.007 3.007L9.45 18.95l-1.414 1.414M12 6.253a4.5 4.5 0 100 9l3.007 3.007L14.55 18.95l1.414 1.414"
                  ></path>
                </svg>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Resources & Tools</h3>
                  <p className="text-gray-600">
                    Access to curated resources, devotionals, and tools to support your growth.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-8">Connect With Me</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              I'd love to hear from you! Whether you have a question, a testimony, or just want to say hello, feel free
              to reach out.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
      {/* <AdBanner slotId="about-page-ad" /> */}
    </div>
  )
}
