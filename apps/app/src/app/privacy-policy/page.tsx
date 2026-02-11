import { FC } from 'react';

const PrivacyPolicy: FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto bg-white shadow-lg p-8 rounded-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Privacy Policy</h1>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">1 - Introduction</h2>
          <p className="text-gray-700">
            At Terred D, we value your privacy and are committed to protecting
            your personal information. This Privacy Policy outlines how we
            collect, use, and safeguard your data when you visit our website and
            use our services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">
            2 - Information We Collect
          </h2>
          <p className="text-gray-700">
            We collect personal information that you provide directly, such as
            your name, email address, phone number, and payment details when you
            make a purchase or contact us. We also gather information
            automatically through cookies and other tracking technologies,
            including your IP address, browser type, and browsing behavior.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">
            3 - How We Use Your Information
          </h2>
          <p className="text-gray-700">
            Your information is used to process transactions, fulfill orders,
            and communicate with you regarding your purchase and services. We
            may also use your data to improve our website, tailor our marketing
            efforts, and personalize communications, if you have opted in to
            receive them.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">4 - Your Rights</h2>
          <p className="text-gray-700">
            You have the right to access, correct, or delete your personal
            information. You can also opt out of receiving marketing
            communications at any time by following the instructions provided in
            those communications or by contacting us directly.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">
            5 - Cookies and Tracking Technologies
          </h2>
          <p className="text-gray-700">
            We use cookies and similar technologies to enhance your browsing
            experience and analyze website usage. You can manage your cookie
            preferences through your browser settings, but please note that
            disabling cookies may affect the functionality of our website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">6 - Contact Us</h2>
          <p className="text-gray-700">
            If you have any questions or concerns about this Privacy Policy or
            how we handle your personal information, please contact us at:
          </p>
          <p className="text-gray-700 mt-4">
            Email:{' '}
            <a href="mailto:privacy@example.com" className="text-blue-600">
              minwoong.jung@guideway.kr
            </a>
            <br />
            Ph-N: +1 213 662 5351
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
