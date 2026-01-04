'use client'
import { useState } from 'react'
import { ContactFormData, contactFormSchema } from '@/schemas'
import './styles.sass'

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

const handleFormSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  const form = e.target as HTMLFormElement
  if ((form.elements.namedItem('website') as HTMLInputElement)?.value) {
    setFormStatus('success')
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
    return;
  }

  const result = contactFormSchema.safeParse(formData)

  if (!result.success) {
    const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {}
    result.error.errors.forEach(error => {
      const field = error.path[0] as keyof ContactFormData
      fieldErrors[field] = error.message
    })
    setFormErrors(fieldErrors)
    setFormStatus('error')
    return
  }

  setFormErrors({})
  setFormStatus('sending')

  const sanitizeInput = (value: string) => {
    return value
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
  }

  try {
    const res = await fetch('https://formspree.io/f/mwpbpbek', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: sanitizeInput(formData.name),
        email: sanitizeInput(formData.email),
        subject: sanitizeInput(formData.subject),
        message: sanitizeInput(formData.message)
      })

    })

    if (res.ok) {
      setFormStatus('success')
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
    } else {
      setFormStatus('error')
    }
  } catch {
    setFormStatus('error')
  }
}

  return (
    <section id='contact' className='section-contact'>
      <div className='section__header'>
        <span>Contact Me</span>
        <div className='section__header-decoration' />
      </div>
      <div className='section-contact__inner'>
        <div className='section-contact__content'>
          <div className='section-contact__info'>
            <div className='section-contact__info-header'>
              <h3 className='section-contact__info-title'>Let&apos;s work together</h3>
              <p className='section-contact__info-description'>
                Ready to bring your ideas to life? I&apos;m here to help build something amazing.
              </p>
            </div>
            
            <div className='section-contact__info-stats'>
              <div className='section-contact__info-stats-item'>
                <span className='section-contact__info-stats-item-number'>24h</span>
                <span className='section-contact__info-stats-item-label'>Response Time</span>
              </div>
              <div className='section-contact__info-stats-item'>
                <span className='section-contact__info-stats-item-number'>100%</span>
                <span className='section-contact__info-stats-item-label'>Client Satisfaction</span>
              </div>
            </div>
            <div className='section-contact__info-expectations'>
              <h4 className='section-contact__info-expectations-title'>What to expect</h4>
              <div className='section-contact__info-expectations-list'>
                <div className='section-contact__info-expectations-item'>Fast, reliable communication</div>
                <div className='section-contact__info-expectations-item'>Clean, modern solutions</div>
                <div className='section-contact__info-expectations-item'>On-time delivery</div>
              </div>
            </div>
          </div>
          <div className='section-contact__form-wrapper'>
            <form className='section-contact__form' onSubmit={handleFormSubmit}>
              <div className='section-contact__form-row'>
                <div className='section-contact__form-group'>
                  <label htmlFor='name' className='section-contact__form-label'>
                    Name <span className='section-contact__form-required'>*</span>
                  </label>
                  <input
                    type='text'
                    id='name'
                    name='name'
                    value={formData.name}
                    onChange={handleFormChange}
                    className={`section-contact__form-input ${formErrors.name ? 'section-contact__form-input--error' : ''}`}
                    placeholder='Your name'
                    disabled={formStatus === 'sending'}
                  />
                  {formErrors.name && (
                    <span className='section-contact__form-error'>{formErrors.name}</span>
                  )}
                </div>
                <div className='section-contact__form-group'>
                  <label htmlFor='email' className='section-contact__form-label'>
                    Email <span className='section-contact__form-required'>*</span>
                  </label>
                  <input
                    type='email'
                    id='email'
                    name='email'
                    value={formData.email}
                    onChange={handleFormChange}
                    className={`section-contact__form-input ${formErrors.email ? 'section-contact__form-input--error' : ''}`}
                    placeholder='your.email@example.com'
                    disabled={formStatus === 'sending'}
                  />
                  {formErrors.email && (
                    <span className='section-contact__form-error'>{formErrors.email}</span>
                  )}
                </div>
              </div>
              <div className='section-contact__form-group'>
                <label htmlFor='subject' className='section-contact__form-label'>
                  Subject <span className='section-contact__form-required'>*</span>
                </label>
                <input
                  type='text'
                  id='subject'
                  name='subject'
                  value={formData.subject}
                  onChange={handleFormChange}
                  className={`section-contact__form-input ${formErrors.subject ? 'section-contact__form-input--error' : ''}`}
                  placeholder='What would you like to discuss?'
                  disabled={formStatus === 'sending'}
                />
                {formErrors.subject && (
                  <span className='section-contact__form-error'>{formErrors.subject}</span>
                )}
              </div>
              <div className='section-contact__form-group'>
                <label htmlFor='message' className='section-contact__form-label'>
                  Message <span className='section-contact__form-required'>*</span>
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleFormChange}
                  className={`section-contact__form-textarea ${formErrors.message ? 'section-contact__form-textarea--error' : ''}`}
                  placeholder='Tell me about your project or what you&apos;d like to discuss...'
                  rows={6}
                  disabled={formStatus === 'sending'}
                />
                {formErrors.message && (
                  <span className='section-contact__form-error'>{formErrors.message}</span>
                )}
              </div>
                <input type='text' name='website' className='hp-1' style={{ display: 'none' }} tabIndex={-1} autoComplete='off' />
              <div className='section-contact__form-actions'>
                <button
                  type='submit'
                  className={`section-contact__form-submit ${formStatus === 'sending' ? 'section-contact__form-submit--loading' : ''}`}
                  disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? (
                    <>
                      <i className='fas fa-spinner section-contact__form-spinner'></i>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <i className='fas fa-paper-plane'></i>
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
              {formStatus === 'success' && (
                <div className='section-contact__form-status section-contact__form-status--success'>
                  <i className='fas fa-check-circle'></i>Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}
              {formStatus === 'error' && (
                <div className='section-contact__form-status section-contact__form-status--error'>
                  <i className='fas fa-exclamation-circle'></i>Failed to send message. Please fix the errors and try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}