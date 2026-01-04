import Link from 'next/link'
import './styles.sass'

export default function TermsPage() {
  return (
    <main className='legal-wrapper'>
      <div className='legal-container'>
        <h1>Terms and Conditions</h1>
        <p className='updated'>Last updated: July 11, 2025</p>

        <h2>1. Agreement</h2>
        <p>By using this site, you agree to these terms and our Privacy Policy.</p>

        <h2>2. Use of the Site</h2>
        <ul>
          <li>No illegal or unauthorized activity</li>
          <li>No interference with site performance or security</li>
        </ul>

        <h2>3. Intellectual Property</h2>
        <p>All content is owned by Gavin Negron and may not be reused without permission.</p>

        <h2>4. Liability</h2>
        <p>We are not responsible for any damages from using this site.</p>

        <h2>5. Updates</h2>
        <p>Terms may change. Continued use means you accept any updates.</p>

        <h2>6. Contact</h2>
        <p>Email <a href='mailto:contact@gavinnegron.dev'>contact@gavinnegron.dev</a> for questions.</p>

        <div className='legal-links'>
          <Link href='/privacy'>View Privacy Policy</Link>
        </div>
      </div>
    </main>
  )
}
