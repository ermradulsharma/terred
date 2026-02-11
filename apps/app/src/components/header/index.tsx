import React from 'react';
import HeaderVideo from './components/HeaderVideo';
import logo from '@assets/images/logo.png';
import Image from 'next/image';
const Header = () => {
  return (
    <div className="flex flex-col items-center py-10">
      <Image src={logo} width={150} height={150} alt="logo" />
      <HeaderVideo />
    </div>
  );
};

export default Header;
