import LoginNav from '@/components/LoginNav';
import React from 'react'

export default function AuthLayout({ children }) {
  return (
    <section>
        <LoginNav/>
      {children}
    </section>
  );
}