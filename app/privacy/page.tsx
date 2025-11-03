export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-green-800">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">1. Introduction</h2>
            <p className="text-gray-700 mb-4">
              At Belushi's Farm, we are committed to protecting your privacy and ensuring the security of your personal
              information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information
              when you visit our website and use our services.
            </p>
            <p className="text-gray-700 mb-4">
              By using our website, you consent to the data practices described in this policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">2. Information We Collect</h2>

            <h3 className="text-xl font-semibold mb-3 text-green-700">Personal Information</h3>
            <p className="text-gray-700 mb-4">
              We may collect personal information that you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Name and contact information (email address, phone number)</li>
              <li>Delivery address and billing information</li>
              <li>Age verification information</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Order history and preferences</li>
              <li>Communications with us (emails, messages, feedback)</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 text-green-700">Automatically Collected Information</h3>
            <p className="text-gray-700 mb-4">When you visit our website, we may automatically collect:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>IP address and location information</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Pages visited and time spent on our website</li>
              <li>Referring website information</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">3. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders and our services</li>
              <li>Verify your age and legal eligibility to purchase our products</li>
              <li>Provide customer support and respond to your inquiries</li>
              <li>Improve our website, products, and services</li>
              <li>Comply with legal obligations and enforce our terms</li>
              <li>Prevent fraud and ensure security</li>
              <li>Send you important updates about our services (with your consent)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">4. Information Sharing and Disclosure</h2>
            <p className="text-gray-700 mb-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties except as
              described below:
            </p>

            <h3 className="text-xl font-semibold mb-3 text-green-700">Service Providers</h3>
            <p className="text-gray-700 mb-4">
              We may share your information with trusted third-party service providers who assist us in operating our
              website, conducting our business, or serving you, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Payment processors</li>
              <li>Delivery and logistics partners</li>
              <li>Email service providers</li>
              <li>Website hosting and analytics providers</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 text-green-700">Legal Requirements</h3>
            <p className="text-gray-700 mb-4">
              We may disclose your information when required by law, regulation, legal process, or governmental request,
              or to protect our rights, property, or safety, or that of others.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">5. Data Security</h2>
            <p className="text-gray-700 mb-4">
              We implement appropriate technical and organizational security measures to protect your personal
              information against unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Encryption of sensitive data in transit and at rest</li>
              <li>Secure server infrastructure</li>
              <li>Regular security assessments and updates</li>
              <li>Limited access to personal information on a need-to-know basis</li>
              <li>Employee training on data protection practices</li>
            </ul>
            <p className="text-gray-700 mb-4">
              However, no method of transmission over the internet or electronic storage is 100% secure. While we strive
              to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">6. Cookies and Tracking Technologies</h2>
            <p className="text-gray-700 mb-4">
              We use cookies and similar tracking technologies to enhance your experience on our website. Cookies are
              small data files stored on your device that help us:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Remember your preferences and settings</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Improve website functionality and performance</li>
              <li>Provide personalized content and recommendations</li>
            </ul>
            <p className="text-gray-700 mb-4">
              You can control cookies through your browser settings, but disabling cookies may affect website
              functionality.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">7. Data Retention</h2>
            <p className="text-gray-700 mb-4">
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this
              policy, comply with legal obligations, resolve disputes, and enforce our agreements. When information is
              no longer needed, we securely delete or anonymize it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">8. Your Rights and Choices</h2>
            <p className="text-gray-700 mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Access: Request information about the personal data we hold about you</li>
              <li>Correction: Request correction of inaccurate or incomplete information</li>
              <li>Deletion: Request deletion of your personal information (subject to legal requirements)</li>
              <li>Portability: Request a copy of your data in a structured, machine-readable format</li>
              <li>Opt-out: Unsubscribe from marketing communications</li>
            </ul>
            <p className="text-gray-700 mb-4">
              To exercise these rights, please contact us through our order page with your request.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">9. Third-Party Links</h2>
            <p className="text-gray-700 mb-4">
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or
              content of these external sites. We encourage you to review the privacy policies of any third-party sites
              you visit.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">10. Children's Privacy</h2>
            <p className="text-gray-700 mb-4">
              Our services are not intended for individuals under the age of 21. We do not knowingly collect personal
              information from anyone under 21. If we become aware that we have collected information from someone under
              21, we will delete that information immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">11. Changes to This Privacy Policy</h2>
            <p className="text-gray-700 mb-4">
              We may update this Privacy Policy from time to time to reflect changes in our practices or applicable
              laws. We will notify you of any material changes by posting the updated policy on our website with a new
              "Last updated" date.
            </p>
            <p className="text-gray-700 mb-4">
              Your continued use of our services after any changes indicates your acceptance of the updated policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-green-800">12. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices,
              please contact us through our order page.
            </p>
          </section>
        </div>

        <div className="mt-12 p-6 bg-green-50 rounded-lg">
          <p className="text-green-800 font-semibold mb-2">Questions About Your Privacy?</p>
          <p className="text-green-700 text-sm">
            We're committed to protecting your privacy. If you have any questions or concerns about how we handle your
            personal information, please reach out to us through our{" "}
            <a href="/order" className="text-green-600 hover:text-green-800 underline">
              order page
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
