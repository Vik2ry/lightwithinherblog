import Header from "@/components/Header"
import Footer from "@/components/Footer"
// import AdBanner from "@/components/AdBanner"
import Link from "next/link"

export const metadata = {
  title: "Who This Is For - Light Within Her",
  description:
    "Discover if Light Within Her is the right space for your healing journey. For Christian women ready to heal, grow, and walk in purpose.",
}

export default function WhoThisIsForPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">You're Not Here By Accident</h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Whether you're feeling emotionally drained, spiritually disconnected, or unsure of your identity — this is
              a space for you.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Introduction */}
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6">
                I Created Light Within Her to Help Women Like You
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-purple-50 rounded-lg p-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      ></path>
                    </svg>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-gray-900 mb-3">Heal Emotional Wounds</h3>
                  <p className="text-gray-600">
                    Through faith-based approaches that honor both your spiritual journey and emotional needs
                  </p>
                </div>

                <div className="bg-pink-50 rounded-lg p-6">
                  <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                      ></path>
                    </svg>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-gray-900 mb-3">Rebuild Self-Worth</h3>
                  <p className="text-gray-600">
                    Rooted in God's truth about who you are, not the world's shifting standards
                  </p>
                </div>

                <div className="bg-yellow-50 rounded-lg p-6">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      ></path>
                    </svg>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-gray-900 mb-3">Grow in Clarity</h3>
                  <p className="text-gray-600">Purpose, and peace as you discover who God created you to be</p>
                </div>
              </div>
            </div>

            {/* Ad Banner */}
            {/* <AdBanner slot="7777777777" /> */}

            {/* Who This Blog Is For */}
            <div className="mb-16">
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8 text-center">Who This Blog Is For</h2>

              <div className="space-y-8">
                <div className="bg-white border-l-4 border-purple-500 p-6 shadow-sm">
                  <h3 className="font-semibold text-xl text-gray-900 mb-3">
                    Christian Women Navigating Emotional Pain, Insecurity, or Burnout
                  </h3>
                  <p className="text-gray-600 mb-4">
                    You love Jesus, but you're struggling. Maybe you're dealing with anxiety, depression, past trauma,
                    or just feeling overwhelmed by life. You want to honor God with your life, but you're not sure how
                    to heal while holding onto your faith.
                  </p>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-purple-800 font-medium">
                      "I believe in Jesus, but I still struggle with my mental health. Is that okay?"
                    </p>
                  </div>
                </div>

                <div className="bg-white border-l-4 border-pink-500 p-6 shadow-sm">
                  <h3 className="font-semibold text-xl text-gray-900 mb-3">
                    Women Seeking Practical Ways to Grow Spiritually and Mentally
                  </h3>
                  <p className="text-gray-600 mb-4">
                    You're tired of surface-level advice and "just pray about it" responses. You want real, practical
                    tools that honor both your faith and your humanity. You're looking for wisdom that bridges the gap
                    between spiritual truth and emotional reality.
                  </p>
                  <div className="bg-pink-50 p-4 rounded-lg">
                    <p className="text-pink-800 font-medium">
                      "I need more than just 'trust God' - I need practical steps to healing."
                    </p>
                  </div>
                </div>

                <div className="bg-white border-l-4 border-yellow-500 p-6 shadow-sm">
                  <h3 className="font-semibold text-xl text-gray-900 mb-3">
                    Anyone Tired of Performing and Ready to Heal from Within
                  </h3>
                  <p className="text-gray-600 mb-4">
                    You're exhausted from pretending everything is fine. You've been the "strong one" for so long that
                    you've forgotten what it feels like to be vulnerable and real. You're ready to stop performing and
                    start healing.
                  </p>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <p className="text-yellow-800 font-medium">
                      "I'm tired of having it all together on the outside while falling apart inside."
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* What You'll Find Here */}
            <div className="bg-gray-50 rounded-lg p-8 mb-16">
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6 text-center">What You'll Find Here</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Gentle Truth</h4>
                    <p className="text-gray-600 text-sm">
                      Honest conversations about faith, mental health, and healing
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Practical Healing Tools</h4>
                    <p className="text-gray-600 text-sm">
                      Real strategies you can use today to start your healing journey
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Biblical Wisdom</h4>
                    <p className="text-gray-600 text-sm">Scripture-based encouragement for your healing journey</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Personal Stories</h4>
                    <p className="text-gray-600 text-sm">
                      Real experiences from my own journey and the women I've walked with
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Safe Community</h4>
                    <p className="text-gray-600 text-sm">
                      A judgment-free space where you can be real about your struggles
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Hope & Encouragement</h4>
                    <p className="text-gray-600 text-sm">Reminders that healing is possible and you're not alone</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <div className="bg-purple-600 text-white rounded-lg p-8 max-w-2xl mx-auto">
                <h3 className="font-serif text-2xl font-semibold mb-4">Does This Sound Like You?</h3>
                <p className="text-purple-100 mb-6">
                  If you're nodding your head thinking "Yes, this is exactly what I need," then welcome home, sister.
                  You belong here.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/blog"
                    className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Start Reading
                  </Link>
                  <Link
                    href="/contact"
                    className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors"
                  >
                    Get Support
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
