'use client';
import React, { useEffect } from 'react';
import { useUser, SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import './sign.css';

const Sign = () => {
  const { isSignedIn } = useUser();
  const router = useRouter();
  
  useEffect(() => {
    if (isSignedIn) {
      router.push('/dashboard');
    }
  }, [isSignedIn, router]);

  return (
    <div className="signin-container">
      <header className="navbar">
        <h1 className="logo">Near<span> YOU</span></h1>

        <SignedOut>
          <SignInButton mode="modal">
            <button className="login-btn">Login / Sign Up</button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton />
        </SignedIn>
      </header>

      <main className="signin-content">
        <div className="text-section">
          <div className="ai-badge">100% Trusted</div>
          <h2>
            Connecting You to Trusted<span className="highlight"> Local Experts</span>
          </h2>
          <p>
            Find trusted local experts, compare services instantly, explore details when you need them,
            and book with confidence — your ultimate local service toolkit is here.
          </p>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="signin-btn">Get Started</button>
            </SignInButton>
          </SignedOut>
        </div>

        <div className="image-section">
          <div className="mockup-card">
            <img
              src="https://4kwallpapers.com/images/wallpapers/dream-girl-neon-art--20276.jpg"
              alt="image"
            />
          </div>
        </div>
      </main>

      <section className="features-section">
        <h2>Features That Make You Shine</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Verified Local Experts</h3>
            <p>Connect only with trusted, verified professionals backed by real customer ratings and reviews.</p>
          </div>

          <div className="feature-card">
            <h3>Find Trusted Experts Near You</h3>
            <p>Quickly discover reliable professionals around you for any task — verified, rated, and ready to help.</p>
          </div>

          <div className="feature-card">
            <h3>Hassle-Free Booking & Tracking</h3>
            <p>Book services in seconds, track progress in real time, and manage everything from one clean dashboard.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sign;
