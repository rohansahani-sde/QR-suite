import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Mail, Phone, MapPin, Send, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

function GitHubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact({ navigate }) {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const successCardRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  // Page entrance animation
  useEffect(() => {
    window.scrollTo(0, 0);
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    // Fetch formspree ID from environment variables or use the default provided by user
    const formspreeId = import.meta.env.VITE_FORMSPREE_ID || 'xpznvlop';
    const url = `https://formspree.io/f/${formspreeId}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        // Success animation
        setTimeout(() => {
          if (successCardRef.current) {
            gsap.fromTo(
              successCardRef.current,
              { scale: 0.9, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' }
            );
          }
        }, 50);
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Oops! There was a problem submitting your form.');
      }
    } catch (error) {
      console.error('Formspree submit error:', error);
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong. Please check your internet connection and try again.');
    }
  };

  return (
    <div ref={containerRef} className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-[85vh]">
      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 text-sage-700 hover:text-sage-900 font-bold mb-8 transition-colors duration-200"
      >
        <ArrowLeft size={16} />
        Back to Home
      </button>

      {/* Header */}
      <div className="text-center mb-16">
        <div className="section-label w-fit mx-auto mb-4">Get In Touch</div>
        <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight">
          Let's Start a Conversation
        </h1>
        <p className="text-charcoal/50 mt-4 text-lg max-w-2xl mx-auto leading-relaxed">
          Have questions about QR Suite, feedback on features, or business inquiries?
          Fill out the form or reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        {/* Left Side: Contact Information Cards */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6 sm:p-8 relative overflow-hidden bg-white border border-sage-100/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)]">
            <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-sage-200/20 blur-2xl pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <h3 className="font-bold text-charcoal text-xl mb-4">Contact Information</h3>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-sage-100 flex items-center justify-center text-sage-700 flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal text-sm">Email Us</h4>
                  <a
                    href="mailto:sahanirohan313@email.com"
                    className="text-sage-700 hover:text-sage-900 transition-colors text-sm font-semibold mt-0.5 block"
                  >
                    sahanirohan313@email.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-sage-100 flex items-center justify-center text-sage-700 flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal text-sm">Call Developer</h4>
                  <a
                    href="tel:+91 9793091350"
                    className="text-charcoal/60 hover:text-charcoal transition-colors text-sm font-medium mt-0.5 block"
                  >
                    +91 9793091350
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-sage-100 flex items-center justify-center text-sage-700 flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal text-sm">Location</h4>
                  <p className="text-charcoal/60 text-sm font-medium mt-0.5">
                    Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links Card */}
          <div className="card p-6 sm:p-8 bg-sage-50/50 border border-sage-200/40">
            <h3 className="font-bold text-charcoal text-lg mb-4">Connect With Developer</h3>
            <p className="text-charcoal/50 text-sm leading-relaxed mb-6">
              Follow along for updates, view more projects, or connect professionally via GitHub and LinkedIn.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://github.com/rohansahani-sde"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-white border-2 border-sage-200/60
                  text-charcoal/70 hover:text-charcoal hover:border-sage-400 font-semibold text-sm transition-all duration-200 shadow-sm"
              >
                <GitHubIcon size={16} />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/rohansahani/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-white border-2 border-sage-200/60
                  text-blue-600 hover:text-blue-800 hover:border-blue-300 font-semibold text-sm transition-all duration-200 shadow-sm"
              >
                <LinkedInIcon size={16} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form / Success Card */}
        <div className="lg:col-span-3">
          {status === 'success' ? (
            <div
              ref={successCardRef}
              className="card p-10 text-center flex flex-col items-center justify-center space-y-6 bg-white border border-sage-100/60 shadow-[0_12px_40px_rgb(0,0,0,0.08)] min-h-[460px]"
            >
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-500 shadow-inner animate-bounce">
                <CheckCircle size={38} className="fill-green-50 text-green-500" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-black text-2xl sm:text-3xl text-charcoal">
                  Message Sent Successfully!
                </h3>
                <p className="text-charcoal/50 text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out. Your message has been routed to Formspree, and our team will get back to you shortly.
                </p>
              </div>
              <button
                onClick={() => setStatus('idle')}
                className="btn-primary mt-4"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <div className="card p-6 sm:p-8 bg-white border border-sage-100/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] relative">
              <h3 className="font-bold text-charcoal text-xl mb-6">Send a Message</h3>

              {status === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-red-700 text-sm">
                  <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'loading'}
                      className="input-field"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status === 'loading'}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder="Feedback / Inquiries"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    className="input-field"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    className="input-field resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full btn-primary justify-center py-4 text-base disabled:opacity-75 relative overflow-hidden"
                >
                  {status === 'loading' ? (
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send size={16} />
                      Send Message
                    </div>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
