// pages/terms-conditions.tsx

import { FC } from 'react';

const TermsConditions: FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-12">
            <div className="max-w-4xl mx-auto bg-white shadow-lg p-8 rounded-lg">
                <h1 className="text-3xl font-bold mb-6 text-center">Terms & Conditions</h1>
                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">1 - Introduction</h2>
                    <p className="text-gray-700">Welcome to Terred D. By accessing or using our website and services, you agree to comply with and be bound by the following Terms of Service. Please read them carefully. If you do not agree with these terms, please do not use our website.</p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">2 - Use of Our Website</h2>
                    <p className="text-gray-700">You agree to use our website only for lawful purposes and in a manner that does not infringe on the rights of others or restrict their use and enjoyment of the website. You must not use our site for any illegal or unauthorized activities.</p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">3 - Product Information and Availability</h2>
                    <p className="text-gray-700">We strive to provide accurate product descriptions and images. However, we do not warrant that the product information is always complete, accurate, or current. Product availability is subject to change without notice, and we reserve the right to limit quantities.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">4 - Orders and Payments</h2>
                    <p className="text-gray-700">By placing an order, you agree to provide accurate and complete information. All payments must be made through our accepted payment methods. We reserve the right to cancel or refuse any order for reasons including but not limited to product availability or errors in pricing.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">5 - Shipping and Delivery</h2>
                    <p className="text-gray-700">We will make reasonable efforts to ship your order in a timely manner. However, delivery times are estimates and may vary due to unforeseen circumstances. We are not responsible for any delays or damages that occur during shipping.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">6 - Contact Us</h2>
                    <p className="text-gray-700">If you have any questions or concerns about this Privacy Policy or how we handle your personal information, please contact us at:</p>
                    <p className="text-gray-700 mt-4">Email:{' '}
                        <a href="mailto:info@example.com" className="text-blue-600">info@example.com</a>
                        <br />
                        Ph: +1 234 567 8910
                    </p>
                </section>
            </div>
        </div>
    );
};

export default TermsConditions;
