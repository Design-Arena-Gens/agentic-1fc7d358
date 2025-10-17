'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // In production, this would send data to your backend
  }

  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>Crumbl</div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>🎁 LIMITED TIME OFFER</div>
          <h1 className={styles.heroTitle}>
            Get Your FREE $100<br />Crumbl Gift Card
          </h1>
          <p className={styles.heroSubtitle}>
            Complete a quick survey + try exclusive offers to unlock your gift card!
          </p>
          <div className={styles.heroImage}>
            🍪
          </div>
          <button
            className={styles.ctaButton}
            onClick={() => document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Claim My $100 Gift Card →
          </button>
          <p className={styles.heroFootnote}>
            ⚡ Only 47 gift cards remaining today
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.howItWorks}>
        <h2 className={styles.sectionTitle}>How It Works</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepNumber}>1</div>
            <h3 className={styles.stepTitle}>Enter Your Email</h3>
            <p className={styles.stepText}>Sign up to get started on your journey to free cookies</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>2</div>
            <h3 className={styles.stepTitle}>Complete Survey</h3>
            <p className={styles.stepText}>Answer a few quick questions about your preferences</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>3</div>
            <h3 className={styles.stepTitle}>Try Offers</h3>
            <p className={styles.stepText}>Complete 2-3 partner offers to qualify</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>4</div>
            <h3 className={styles.stepTitle}>Get Your Card</h3>
            <p className={styles.stepText}>Receive your $100 Crumbl gift card via email</p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className={styles.socialProof}>
        <h2 className={styles.sectionTitle}>Join Thousands of Cookie Lovers</h2>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statNumber}>12,847+</div>
            <div className={styles.statLabel}>Gift Cards Claimed</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>4.8★</div>
            <div className={styles.statLabel}>Average Rating</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statNumber}>98%</div>
            <div className={styles.statLabel}>Success Rate</div>
          </div>
        </div>

        <div className={styles.testimonials}>
          <div className={styles.testimonial}>
            <div className={styles.testimonialStars}>★★★★★</div>
            <p className={styles.testimonialText}>
              "I was skeptical at first but I actually got my gift card! The offers were super easy to complete."
            </p>
            <p className={styles.testimonialAuthor}>- Sarah M., via TikTok</p>
          </div>
          <div className={styles.testimonial}>
            <div className={styles.testimonialStars}>★★★★★</div>
            <p className={styles.testimonialText}>
              "Best decision ever! Used my gift card to get cookies for my whole friend group. Took about 20 mins total."
            </p>
            <p className={styles.testimonialAuthor}>- Jake T., College Student</p>
          </div>
          <div className={styles.testimonial}>
            <div className={styles.testimonialStars}>★★★★★</div>
            <p className={styles.testimonialText}>
              "Legit offer! I've already recommended this to all my friends. Free Crumbl is the best Crumbl!"
            </p>
            <p className={styles.testimonialAuthor}>- Emily R., Instagram</p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefits}>
        <h2 className={styles.sectionTitle}>Why People Love This Offer</h2>
        <div className={styles.benefitsList}>
          <div className={styles.benefit}>
            <div className={styles.benefitIcon}>✅</div>
            <div>
              <h3 className={styles.benefitTitle}>100% Free</h3>
              <p className={styles.benefitText}>No hidden costs or subscription fees</p>
            </div>
          </div>
          <div className={styles.benefit}>
            <div className={styles.benefitIcon}>⚡</div>
            <div>
              <h3 className={styles.benefitTitle}>Quick & Easy</h3>
              <p className={styles.benefitText}>Complete in 15-20 minutes</p>
            </div>
          </div>
          <div className={styles.benefit}>
            <div className={styles.benefitIcon}>🔒</div>
            <div>
              <h3 className={styles.benefitTitle}>Safe & Secure</h3>
              <p className={styles.benefitText}>Your information is protected</p>
            </div>
          </div>
          <div className={styles.benefit}>
            <div className={styles.benefitIcon}>🎁</div>
            <div>
              <h3 className={styles.benefitTitle}>Instant Delivery</h3>
              <p className={styles.benefitText}>Get your gift card via email right away</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.finalCta} id="form-section">
        <div className={styles.ctaBox}>
          {!submitted ? (
            <>
              <h2 className={styles.ctaTitle}>Ready to Get Your Free Cookies?</h2>
              <p className={styles.ctaSubtitle}>Enter your email to claim your $100 Crumbl gift card</p>
              <form className={styles.form} onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className={styles.submitButton}>
                  Get Started Now →
                </button>
              </form>
              <p className={styles.disclaimer}>
                By submitting, you agree to complete a survey and partner offers to qualify for the gift card.
                No purchase necessary. Must be 18+ and US resident.
              </p>
            </>
          ) : (
            <div className={styles.successMessage}>
              <div className={styles.successIcon}>🎉</div>
              <h2 className={styles.successTitle}>You're In!</h2>
              <p className={styles.successText}>
                Check your email at <strong>{email}</strong> for next steps to claim your $100 Crumbl gift card.
              </p>
              <p className={styles.successFootnote}>
                Don't see it? Check your spam folder.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Trust Signals */}
      <section className={styles.trustSignals}>
        <div className={styles.trustBadges}>
          <div className={styles.trustBadge}>🔒 SSL Secured</div>
          <div className={styles.trustBadge}>✓ Verified Offer</div>
          <div className={styles.trustBadge}>⚡ Instant Access</div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
        <div className={styles.faqList}>
          <div className={styles.faqItem}>
            <h3 className={styles.faqQuestion}>Is this really free?</h3>
            <p className={styles.faqAnswer}>
              Yes! You'll need to complete a short survey and participate in 2-3 partner offers (like free trials or sign-ups),
              but there's no cost to receive your gift card.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3 className={styles.faqQuestion}>How long does it take?</h3>
            <p className={styles.faqAnswer}>
              Most people complete the process in 15-20 minutes. Once you finish all requirements,
              your gift card will be delivered to your email within 24 hours.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3 className={styles.faqQuestion}>What offers do I need to complete?</h3>
            <p className={styles.faqAnswer}>
              You'll choose from a variety of partner offers including streaming trials, shopping deals, and more.
              Complete 2-3 offers to qualify for your gift card.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3 className={styles.faqQuestion}>Is my information safe?</h3>
            <p className={styles.faqAnswer}>
              Absolutely. We use industry-standard encryption and never sell your personal information.
              Your data is only shared with the partner offers you choose to complete.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          © 2024 Crumbl Rewards. This is an independent promotional offer and is not affiliated with Crumbl Cookies LLC.
        </p>
        <div className={styles.footerLinks}>
          <a href="#" className={styles.footerLink}>Privacy Policy</a>
          <span className={styles.footerDivider}>•</span>
          <a href="#" className={styles.footerLink}>Terms of Service</a>
          <span className={styles.footerDivider}>•</span>
          <a href="#" className={styles.footerLink}>Contact Us</a>
        </div>
      </footer>
    </main>
  )
}
