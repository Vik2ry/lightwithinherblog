import Link from "next/link"
import Header from "@/components/Header"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Linkedin } from "lucide-react"
import Footer from "@/components/Footer"

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[300px] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('/placeholder.svg?height=400&width=1200')" }}>
          <div className="absolute inset-0 bg-black opacity-50" />
          <div className="relative z-10 text-white px-4 md:px-6">
            <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-4">
              Contact Me
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto">
              Let&apos;s connect and explore opportunities to collaborate and drive positive change.
            </p>
          </div>
        </section>

        {/* Contact Form and Info Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                Send a Message
              </h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-lg font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <Input id="name" type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-lg font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="Your Email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-lg font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <Input id="subject" type="text" placeholder="Subject of your message" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-lg font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea id="message" placeholder="Your Message" rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg rounded-full">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                Get in Touch
              </h2>
              <div className="space-y-6 text-lg text-gray-700">
                <div className="flex items-center gap-4">
                  <Mail className="text-purple-600 w-6 h-6" />
                  <span>info@lightwithinher.com (Placeholder)</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-purple-600 w-6 h-6" />
                  <span>+234 800 123 4567 (Placeholder)</span>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="text-purple-600 w-6 h-6 mt-1" />
                  <span>Jos North, Plateau State, Nigeria</span>
                </div>
                <div className="flex items-center gap-4">
                  <Linkedin className="text-purple-600 w-6 h-6" />
                  <Link href="https://www.linkedin.com/in/deborah-emmanuel-77954a21b" target="_blank" rel="noopener noreferrer" className="hover:underline text-purple-600">
                    Connect on LinkedIn
                  </Link>
                </div>
              </div>
              <div className="mt-10">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                  Follow Me
                </h3>
                <div className="flex gap-4">
                  <Link href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
                    <svg
                      className="h-8 w-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33V22C17.343 21.128 22 16.991 22 12z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="sr-only">Facebook</span>
                  </Link>
                  <Link href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
                    <svg
                      className="h-8 w-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 014 9.659v.05c0 4.454 3.106 8.13 7.243 8.976a4.072 4.072 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.844z"
                      />
                    </svg>
                    <span className="sr-only">Twitter</span>
                  </Link>
                  <Link href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
                    <svg
                      className="h-8 w-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.007-.866-.012-1.7-2.782.604-3.37-1.34-3.37-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.004.07 1.532 1.03 1.532 1.03.89 1.529 2.34 1.088 2.904.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.09.39-1.98 1.03-2.68-.104-.253-.448-1.27.097-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.7.117 2.49.331 1.91-1.295 2.75-1.025 2.75-1.025.546 1.38.202 2.397.097 2.65.64.7 1.03 1.59 1.03 2.68 0 3.841-2.339 4.687-4.566 4.935.359.307.678.915.678 1.846 0 1.33-.012 2.41-.012 2.74 0 .268.18.579.688.482A10 10 0 0022 12c0-5.523-4.477-10-10-10z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="sr-only">GitHub</span>
                  </Link>
                  <Link href="#" className="text-gray-700 hover:text-purple-600 transition-colors">
                    <svg
                      className="h-8 w-8"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"
                      />
                      <path
                        d="M16.707 7.293a1 1 0 00-1.414-1.414l-5.657 5.657a1 1 0 00 0 1.414l5.657-5.657zM12 10a2 2 0 110-4 2 2 0 010 4z"
                      />
                    </svg>
                    <span className="sr-only">Instagram</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <Footer />
    </div>
  )
}
export const metadata = {
  title: "Contact Me - Light Within Her",
  description: "Get in touch with me for collaborations, inquiries, or just to say hello!",
}