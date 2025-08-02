import Header from "@/components/Header"
import Footer from "@/components/Footer"

export const metadata = {
  title: "Privacy Policy - Light Within Her",
  description: "Understand the privacy policy for Light Within Her, outlining data collection and usage.",
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-xl text-purple-100">Your privacy is important to us.</p>
          </div>
        </section>

        {/* Privacy Policy Content */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <p>
                This Privacy Policy describes how Light Within Her ("we," "us," or "our") collects, uses, and discloses
                your personal information when you visit or make a purchase from lightwithinher.vercel.app (the "Site").
              </p>

              <h2>Information We Collect</h2>
              <p>
                When you visit the Site, we collect certain information about your device, your interaction with the
                Site, and information necessary to process your purchases. We may also collect additional information if
                you contact us for customer support. In this Privacy Policy, we refer to any information that can
                uniquely identify an individual (including the information below) as "Personal Information."
              </p>

              <h3>Device Information</h3>
              <ul>
                <li>
                  **Examples of Personal Information collected:** version of web browser, IP address, time zone, cookie
                  information, what sites or products you view, search terms, and how you interact with the Site.
                </li>
                <li>
                  **Purpose of collection:** to load the Site accurately for you, and to perform analytics on Site usage
                  to optimize our Site.
                </li>
                <li>
                  **Source of collection:** Collected automatically when you access our Site using cookies, log files,
                  web beacons, tags, or pixels.
                </li>
                <li>**Disclosure for a business purpose:** shared with our processor Google Analytics.</li>
              </ul>

              <h3>Order Information</h3>
              <ul>
                <li>
                  **Examples of Personal Information collected:** name, billing address, shipping address, payment
                  information (including credit card numbers, email address, and phone number.
                </li>
                <li>
                  **Purpose of collection:** to provide products or services to you to fulfill our contract, to process
                  your payment information, arrange for shipping, and provide you with invoices and/or order
                  confirmations, communicate with you, screen our orders for potential risk or fraud, and when in line
                  with the preferences you have shared with us, provide you with information or advertising relating to
                  our products or services.
                </li>
                <li>**Source of collection:** collected from you.</li>
                <li>
                  **Disclosure for a business purpose:** shared with our processor [List all vendors with whom you share
                  this information, e.g., payment gateways, shipping companies, and customer support platforms].
                </li>
              </ul>

              <h3>Customer Support Information</h3>
              <ul>
                <li>
                  **Examples of Personal Information collected:** [Any other information you collect from customer
                  support, e.g., email address, phone number, message content].
                </li>
                <li>**Purpose of collection:** to provide customer support.</li>
                <li>**Source of collection:** collected from you.</li>
              </ul>

              <h2>Sharing Personal Information</h2>
              <p>
                We share your Personal Information with service providers to help us provide our services and fulfill
                our contracts with you, as described above. For example:
              </p>
              <ul>
                <li>
                  We use Google Analytics to help us understand how our customers use the Site. You can read more about
                  how Google uses your Personal Information here:{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                    https://policies.google.com/privacy
                  </a>
                  . You can also opt-out of Google Analytics here:{" "}
                  <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
                    https://tools.google.com/dlpage/gaoptout
                  </a>
                  .
                </li>
                <li>
                  We may share your Personal Information to comply with applicable laws and regulations, to respond to a
                  subpoena, search warrant or other lawful request for information we receive, or to otherwise protect
                  our rights.
                </li>
              </ul>

              <h2>Your Rights</h2>
              <p>
                If you are a resident of the European Economic Area (EEA), you have the right to access the Personal
                Information we hold about you, to port it to a new service, and to ask that your Personal Information be
                corrected, updated, or erased. If you would like to exercise this right, please contact us through the
                contact information below.
              </p>
              <p>
                Your Personal Information will be initially processed in Ireland and then will be transferred outside of
                Europe for storage and further processing, including to Canada and the United States.
              </p>

              <h2>Cookies</h2>
              <p>
                A cookie is a small amount of information that’s downloaded to your computer or device when you visit
                our Site. We use a number of different cookies, including functional, performance, advertising, and
                social media or content cookies. Cookies make your browsing experience better by allowing the website to
                remember your actions and preferences (such as login and region selection). This means you don’t have to
                re-enter this information each time you return to the site or browse from one page to another. Cookies
                also provide information on how people use the website, for instance, whether it’s their first time
                visiting or if they are a frequent visitor.
              </p>
              <p>
                Most browsers automatically accept cookies, but you can choose whether or not to accept cookies through
                your browser controls, often found in your browser’s “Tools” or “Preferences” menu. For more information
                on how to modify your browser settings or how to block, manage or filter cookies can be found in your
                browser’s help file or through such sites as{" "}
                <a href="www.allaboutcookies.org" target="_blank" rel="noopener noreferrer">
                  www.allaboutcookies.org
                </a>
                .
              </p>

              <h2>Changes</h2>
              <p>
                We may update this Privacy Policy from time to time in order to reflect, for example, changes to our
                practices or for other operational, legal, or regulatory reasons.
              </p>

              <h2>Contact</h2>
              <p>
                For more information about our privacy practices, if you have questions, or if you would like to make a
                complaint, please contact us by e-mail at hello@lightwithinher.com.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
