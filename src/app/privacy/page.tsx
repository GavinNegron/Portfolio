import Link from 'next/link'
import './styles.sass'

export default function PrivacyPolicyPage() {
  return (
    <main className='legal-wrapper'>
      <div className='legal-container'>
        <h1>Privacy Policy</h1>
        <p className='updated'>Last updated: July 11, 2025</p>

        <p>This Privacy Policy explains how Gavin Negron (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) collects, uses, and protects your personal information when you visit or use our website.</p>

        <h2>1. Information We Collect</h2>
        <ul>
          <li>Contact info (name, email, phone number)</li>
          <li>Usage data (IP address, browser, device info)</li>
        </ul>

        <h2>2. How We Use It</h2>
        <ul>
          <li>Provide and improve services</li>
          <li>Respond to inquiries</li>
          <li>Send updates (if subscribed)</li>
        </ul>

        <h2>3. Sharing</h2>
        <p>We don’t sell your data. Trusted service providers may help us operate this site but must keep your info secure.</p>

        <h2>4. Cookies</h2>
        <p>We use cookies to improve your experience. You can disable them in browser settings.</p>

        <h2>5. Security</h2>
        <p>We take reasonable steps to protect your data but can’t guarantee absolute security.</p>

        <h2>6. Your Rights</h2>
        <p>You can request to view, correct, or delete your data by contacting us.</p>

        <h2>7. Contact</h2>
        <p>Email us at <a href='mailto:contact@gavinnegron.dev'>contact@gavinnegron.dev</a></p>

        <div className='legal-links'>
          <Link href='/terms'>View Terms and Conditions</Link>
        </div>
      </div>
    </main>
  )
}