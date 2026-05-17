'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button, Burger, Drawer, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconWorld, IconPlaneTilt } from '@tabler/icons-react';

export function Header() {
  const [opened, { toggle, close }] = useDisclosure(false);

  const navLinks = [
    { label: 'Study Abroad', href: '/study-abroad' },
    { label: 'Education Loan', href: '/education-loan' },
    { label: 'Contact Us', href: '/contact-us' },
    { label: 'Tools', href: '/tools' },
  ];

  return (
    <header className="border-b border-gray-200 bg-white w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center">
            <img 
              src="/assets/images/header-logo.png" 
              alt="Student's Choice" 
              className="h-14 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* Navigation Menu (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.label}
                href={link.href} 
                className="text-black font-semibold text-[15px] hover:text-[#8424e8] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Button (Desktop) */}
          <div className="hidden md:flex items-center">
            <Button 
              radius="xl" 
              size="md"
              bg="#8424e8"
              className="font-semibold px-8 hover:opacity-90 transition-opacity"
            >
              Login
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Burger 
            opened={opened} 
            onClick={toggle} 
            className="md:hidden" 
            size="sm" 
            color="#8424e8"
          />
          
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <Drawer
        opened={opened}
        onClose={close}
        size="100%"
        padding="md"
        title={
          <img 
            src="/assets/images/header-logo.png" 
            alt="Student's Choice" 
            className="h-30 w-auto object-contain"
          />
        }
        className="md:hidden"
        zIndex={100}
      >
        <Stack gap="lg" mt="xl">
          {navLinks.map((link) => (
            <Link 
              key={link.label}
              href={link.href} 
              onClick={close}
              className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4"
            >
              {link.label}
            </Link>
          ))}
          <Button 
            radius="xl" 
            size="lg"
            bg="#8424e8"
            className="mt-4 font-bold h-14"
          >
            Login
          </Button>
        </Stack>
      </Drawer>
    </header>
  );
}
