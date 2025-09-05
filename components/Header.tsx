import React from 'react';
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs';
import { checkUser } from '@/lib/checkUser';
import { Button } from './ui/button';
import Link from 'next/link';

const Header = async () => {
  await checkUser();

  return (
    <div className="flex justify-between items-center">
      <Link href="/">
        <h1 className="tracking-tight text-6xl cursor-pointer hover:opacity-80 transition-opacity">
          Buy me a coffee
        </h1>
      </Link>
      <div className="flex items-center gap-4">
        <SignedIn>
          <Link href="/payments">
            <Button variant="outline">My Orders</Button>
          </Link>
        </SignedIn>
        <div>
          <SignedOut>
            <SignInButton />
            <SignUpButton>
              <Button className="ml-4">Sign Up</Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox: {
                    width: '3rem',
                    height: '3rem',
                  },
                },
              }}
            />
          </SignedIn>
        </div>
      </div>
    </div>
  );
};

export default Header;
