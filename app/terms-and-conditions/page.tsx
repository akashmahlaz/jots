import React from 'react';

const TermsAndConditions = () => {
  const companyName = "Punjab Tech";
  const effectiveDate = "August 30, 2025";
  const contactEmail = "info@punjabtech.online";
  const websiteUrl = "https://punjabtech.online"; // Replace with your actual domain
  const governingLaw = "the laws of India";
  const jurisdiction = "Chandigarh, India";

  return (
    <div className="bg-gray-50 text-gray-800 font-sans antialiased">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl shadow-lg">
          <header className="mb-10 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Terms and Conditions
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Last Updated: {effectiveDate}
            </p>
          </header>

          <div className="prose prose-lg max-w-none prose-indigo">
            <p>
              Please read these Terms and Conditions ("Terms", "Terms and Conditions") carefully before using the {websiteUrl} website and the services offered by {companyName} ("us", "we", or "our").
            </p>
            <p>
              Your access to and use of the Service is conditioned upon your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and clients who wish to access or use the Service. By accessing or using the Service, you agree to be bound by these Terms.
            </p>

            <h2 id="services">1. Our Services</h2>
            <p>
              {companyName} provides a range of digital services including, but not limited to, website development, application development, Search Engine Optimization (SEO), App Store Optimization (ASO), AI and automation solutions, and digital marketing ("Services"). All services provided are subject to a separate agreement or statement of work that will detail the scope, deliverables, and fees.
            </p>

            <h2 id="user-responsibilities">2. Client Responsibilities</h2>
            <p>
              As a client, you agree to:
            </p>
            <ul>
                <li>Provide accurate and complete information when requested.</li>
                <li>Provide necessary access to systems, platforms, or content required for us to perform the Services.</li>
                <li>Ensure that all materials provided by you (e.g., text, images, logos) do not infringe upon the intellectual property rights of any third party.</li>
                <li>Use our Services for lawful purposes only.</li>
            </ul>

            <h2 id="intellectual-property">3. Intellectual Property Rights</h2>
            <p>
                <strong>Our IP:</strong> The Service and its original content (excluding content provided by clients), features, and functionality are and will remain the exclusive property of {companyName} and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of {companyName}.
            </p>
            <p>
                <strong>Client IP:</strong> Upon full and final payment for the Services, we grant to you all rights, title, and interest in the final deliverables. We retain the right to use the deliverables for promotional purposes, such as in our portfolio.
            </p>

            <h2 id="payment-terms">4. Payments and Fees</h2>
            <p>
              Fees for our Services will be defined in a specific project proposal or service agreement. Unless otherwise stated, all fees are due as per the payment schedule outlined in said agreement. Late payments may result in suspension of work and/or incur late fees. All fees are non-refundable once work has commenced.
            </p>

            <h2 id="confidentiality">5. Confidentiality</h2>
            <p>
              Both parties agree to treat all information shared during the course of the project as confidential. This includes business strategies, client lists, technical data, and project details. This information will not be disclosed to any third party without prior written consent, except as required by law.
            </p>

            <h2 id="limitation-of-liability">6. Limitation of Liability</h2>
            <p>
              In no event shall {companyName}, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of our Services or any deliverables. Our total liability for any claim arising out of or relating to our Services shall not exceed the total fees paid by you to us for the Services in question.
            </p>
             <h2 id="warranties-disclaimer">7. Disclaimer of Warranties</h2>
            <p>
             Our services are provided on an "AS IS" and "AS AVAILABLE" basis. {companyName} makes no warranties, expressed or implied, and hereby disclaims all other warranties, including without limitation, implied warranties of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
            </p>

            <h2 id="termination">8. Termination</h2>
            <p>
              We may terminate or suspend your access to our Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever, including but not limited to a breach of the Terms. A client may terminate a service agreement as outlined in the specific project contract.
            </p>

            <h2 id="governing-law">9. Governing Law & Jurisdiction</h2>
            <p>
              These Terms shall be governed and construed in accordance with {governingLaw}, without regard to its conflict of law provisions. Any legal action or proceeding arising under these Terms will be brought exclusively in the courts located in {jurisdiction}, and the parties hereby consent to the personal jurisdiction and venue therein.
            </p>

            <h2 id="changes-to-terms">10. Changes to These Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
            </p>

            <h2 id="contact-us">11. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us:
            </p>
            <ul>
              <li><strong>By Email:</strong> <a href={`mailto:${contactEmail}`} className="text-indigo-600 hover:text-indigo-800">{contactEmail}</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
