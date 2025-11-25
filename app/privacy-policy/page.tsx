import React from 'react';

// It's a good practice to have a dedicated component for icons.
const ExternalLinkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="inline-block ml-1 h-4 w-4"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const PrivacyPolicy = () => {
  const companyName = "Punjab Tech";
  const effectiveDate = "August 30, 2025";
  const contactEmail = "info@punjabtech.online";
  const websiteUrl = "https://punjabtech.online"; // Replace with your actual domain

  return (
    <div className="bg-gray-50 text-gray-800 font-sans antialiased">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl shadow-lg">
          <header className="mb-10 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Last Updated: {effectiveDate}
            </p>
          </header>

          <div className="prose prose-lg max-w-none prose-indigo">
            <p>
              Welcome to {companyName}! We are committed to protecting your privacy and handling your personal data in an open and transparent manner. This privacy policy ("Policy") explains how we collect, use, process, and safeguard your information when you visit our website ({websiteUrl}) and use our services, which include website and app development, SEO, AEO, AI and automations, and digital marketing.
            </p>

            <h2 id="information-collection">1. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us, information collected automatically when you use our services, and information from third-party sources.
            </p>
            <h3>a. Information You Provide to Us</h3>
            <ul>
              <li>
                <strong>Contact and Communication Information:</strong> When you fill out our contact forms, request a quote, subscribe to our newsletter, or otherwise communicate with us, you may provide us with your name, email address, phone number, company name, and the content of your message.
              </li>
              <li>
                <strong>Project Details:</strong> When you engage our services, we collect information necessary to complete the project, such as business goals, project specifications, and access credentials for relevant platforms (e.g., web hosting, social media accounts).
              </li>
              <li>
                <strong>Payment Information:</strong> For paid services, we utilize third-party payment processors. We do not store your full credit card or bank account details.
              </li>
            </ul>

            <h3>b. Information We Collect Automatically</h3>
            <ul>
              <li>
                <strong>Log and Usage Data:</strong> Like most websites, our servers automatically collect information when you access or use our site. This includes your IP address, browser type and settings, device information, operating system, pages viewed, and the dates/times of your visits.
              </li>
              <li>
                <strong>Cookies and Tracking Technologies:</strong> We use cookies, web beacons, and similar technologies to help us operate our website, understand user behavior, and improve our services. You can control the use of cookies at the individual browser level.
              </li>
            </ul>

            <h2 id="how-we-use-information">2. How We Use Your Information</h2>
            <p>
              We use the information we collect for various business purposes, including:
            </p>
            <ul>
              <li>
                <strong>To Provide and Improve Our Services:</strong> To deliver the services you have requested, manage your projects, and enhance our offerings based on feedback and usage patterns.
              </li>
              <li>
                <strong>Communication:</strong> To respond to your inquiries, send you project updates, provide customer support, and send you marketing communications that we believe may be of interest to you (you can opt-out at any time).
              </li>
              <li>
                <strong>Analytics and Performance:</strong> To monitor and analyze trends, usage, and activities in connection with our website and services to improve functionality and user experience.
              </li>
              <li>
                <strong>Security and Legal Compliance:</strong> To protect our website, services, and users from fraud and abuse, and to comply with legal obligations, court orders, or other governmental requests.
              </li>
            </ul>

            <h2 id="information-sharing">3. How We Share Your Information</h2>
            <p>
              We do not sell your personal information. We may share your information in the following limited circumstances:
            </p>
            <ul>
              <li>
                <strong>Service Providers:</strong> We may share information with third-party vendors, consultants, and other service providers who need access to such information to carry out work on our behalf (e.g., web hosting providers, analytics tools, CRM platforms).
              </li>
              <li>
                <strong>Business Transfers:</strong> In connection with any merger, sale of company assets, financing, or acquisition of all or a portion of our business by another company.
              </li>
              <li>
                <strong>Legal Requirements:</strong> If we believe that disclosure is reasonably necessary to comply with any applicable law, regulation, legal process, or governmental request.
              </li>
              <li>
                <strong>With Your Consent:</strong> We may share your information for other purposes with your explicit consent.
              </li>
            </ul>

            <h2 id="data-security">4. Data Security</h2>
            <p>
              We implement a variety of security measures to maintain the safety of your personal information. We use industry-standard encryption (such as SSL) to protect data transmissions. However, please remember that no method of transmission over the Internet or method of electronic storage is 100% secure.
            </p>

            <h2 id="your-data-rights">5. Your Data Rights and Choices</h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal data. These may include the right to:
            </p>
            <ul>
              <li>Access a copy of your personal data.</li>
              <li>Request correction of inaccurate personal data.</li>
              <li>Request erasure of your personal data.</li>
              <li>Object to the processing of your personal data.</li>
              <li>Request that we restrict the processing of your personal data.</li>
            </ul>
            <p>
              To exercise any of these rights, please contact us at <a href={`mailto:${contactEmail}`} className="text-indigo-600 hover:text-indigo-800">{contactEmail}</a>.
            </p>

            <h2 id="third-party-links">6. Third-Party Links</h2>
            <p>
              Our website may contain links to other websites that are not operated by us. If you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
            </p>

            <h2 id="childrens-privacy">7. Children's Privacy</h2>
            <p>
              Our services are not intended for use by children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.
            </p>

            <h2 id="policy-changes">8. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage you to review this Policy periodically for any changes.
            </p>

            <h2 id="contact-us">9. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or our data practices, please do not hesitate to contact us:
            </p>
            <ul>
              <li><strong>By Email:</strong> <a href={`mailto:${contactEmail}`} className="text-indigo-600 hover:text-indigo-800">{contactEmail}</a></li>
              {/* Add other contact methods if available */}
              {/* <li><strong>By Mail:</strong> [Your Company Address]</li> */}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
