import Link from 'next/link';
import React from 'react';

type MenuSectionProps = {
  title: string;
  items: { label: string; href: string }[];
};

const MenuSection: React.FC<MenuSectionProps> = ({ title, items }) => {
  return (
    <div className="p-4 bg-[#251D18] text-white rounded-md">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index} className="mb-2">
            <Link href={item.href} className="hover:text-secondary">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuSection;
