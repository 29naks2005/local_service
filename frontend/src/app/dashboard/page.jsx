'use client'

import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';

export default function Page() {
  return (
    <div>
      <h1>How are you? This is the dashboard of Local Service App</h1>
      <SignedOut>
        <SignInButton mode="modal">
          <button className="login-btn">Login / Sign Up</button>
        </SignInButton>
      </SignedOut>

      <SignedIn>
        <UserButton />
      </SignedIn>
    </div>
  )
}
