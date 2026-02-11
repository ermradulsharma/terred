import React from 'react';
import footerBG from '@assets/images/footer-bg.png';
import MenuSection from './components/MenuSection';
import { pagesFooterSection, legalFooterSection } from '@data/data';
import { socialFooterSection } from '@data/index'; // Import your social links array

const Footer = () => {
  return (
    <div
      className="relative bg-[#251D18] text-white py-10"
      style={{
        backgroundImage: `url(${footerBG.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start px-6 lg:px-32 gap-8">
        <div className="flex flex-col space-y-4 max-w-xs">
          <p className="text-sm md:pt-5">
            We are passionate about empowering you to embrace your natural
            beauty and achieve a glowing, healthy complexion.
          </p>
          <div className="flex space-x-4">
            {socialFooterSection.map((item, index) => (
              <a
                key={index}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="flex space-x-16">
          <MenuSection title="Pages" items={pagesFooterSection} />
          <MenuSection title="Legal" items={legalFooterSection} />
        </div>

        <div className="flex flex-col space-y-4">
          <h2 className="text-xl font-bold">Contact us</h2>
          <p>Email: support@terred.com</p>
          <p>Phone: +123 456 7890</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
