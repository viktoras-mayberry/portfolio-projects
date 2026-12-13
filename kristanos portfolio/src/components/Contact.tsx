import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2, Mail, User, Building2, Briefcase, DollarSign, MessageSquare } from 'lucide-react';
import { getSupabase } from '@/lib/supabase';
import { useScrollReveal } from '@/lib/hooks';
import type { ContactFormData } from '@/lib/types';
import { contactLinks } from '@/data/contact';

const projectTypes = ['AI UGC Ad', 'Product Commercial', 'Social Media Ad', 'Explainer Video', 'AI Visual Content', 'Other'];
const budgetRanges = ['₦25,000 (Single Video)', '₦80,000 / month (Starter)', '₦140,000 / month (Growth)', 'Custom Budget'];

export default function Contact() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    brand: '',
    project_type: 'AI UGC Ad',
    budget: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const supabase = getSupabase();
    if (!supabase) {
      setStatus('error');
      setErrorMessage(
        'Form submissions are not connected yet. Please set up the database connection (see README) and try again.'
      );
      return;
    }

    try {
      const { error } = await supabase.from('contact_submissions').insert({
        name: formData.name,
        email: formData.email,
        brand: formData.brand || null,
        project_type: formData.project_type,
        budget: formData.budget || null,
        message: formData.message,
      });

      if (error) throw error;

      setStatus('success');
      setFormData({ name: '', email: '', brand: '', project_type: 'AI UGC Ad', budget: '', message: '' });
    } catch (err) {
      console.error('contact submission failed', err);
      setStatus('error');
      setErrorMessage('Your message could not be sent. Please try again in a moment.');
    }
  };

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-ink-50 border-t border-ink-100">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: heading */}
          <div>
            <p className="text-sm font-mono text-ink-400 mb-4">CONTACT</p>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-ink-900 leading-[1.1] mb-6">
              Let's make something worth watching.
            </h2>
            <p className="text-ink-500 text-lg leading-relaxed mb-10">
              Have a product, service or campaign that deserves attention? Tell me what
              you're working on.
            </p>

            {/* Submission info + direct contact */}
            <div className="border-t border-ink-200 pt-8">
              <p className="text-sm text-ink-500 leading-relaxed max-w-md mb-6">
                Send your project brief using the form and it lands directly in my
                project inbox. I review every enquiry personally and reply as soon as
                possible. Prefer to reach out directly?
              </p>
              <ul className="space-y-3">
                {contactLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group inline-flex items-center gap-3 text-ink-900"
                    >
                      <span className="w-10 h-10 rounded-full bg-white border border-ink-200 flex items-center justify-center group-hover:border-ink-900 transition-colors">
                        <link.icon className="w-4 h-4 text-ink-500 group-hover:text-ink-900 transition-colors" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-xs font-medium text-ink-400 uppercase">{link.label}</span>
                        <span className="text-sm font-medium group-hover:underline underline-offset-4">
                          {link.value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {status === 'success' ? (
              <div className="bg-white rounded-2xl border border-ink-200 p-10 text-center">
                <div className="w-16 h-16 bg-ink-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-ink-900 mb-3">Message sent</h3>
                <p className="text-ink-500 mb-8 max-w-sm mx-auto">
                  Thanks for reaching out. I'll review your project details and get back to
                  you as soon as possible.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-6 py-3 bg-ink-100 text-ink-900 font-medium rounded-lg border border-ink-200 hover:border-ink-400 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-ink-200 p-7 md:p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase mb-2">
                      <User className="w-3.5 h-3.5" />
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-ink-50 border border-ink-200 rounded-lg text-ink-900 placeholder-ink-400 focus:outline-none focus:border-ink-900 focus:bg-white transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase mb-2">
                      <Mail className="w-3.5 h-3.5" />
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                      title="Please enter a full email address, e.g. you@brand.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@email.com"
                      className="w-full px-4 py-3 bg-ink-50 border border-ink-200 rounded-lg text-ink-900 placeholder-ink-400 focus:outline-none focus:border-ink-900 focus:bg-white transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase mb-2">
                    <Building2 className="w-3.5 h-3.5" />
                    Brand / Company
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={formData.brand}
                    onChange={(e) => handleChange('brand', e.target.value)}
                    placeholder="Your brand or company name"
                    className="w-full px-4 py-3 bg-ink-50 border border-ink-200 rounded-lg text-ink-900 placeholder-ink-400 focus:outline-none focus:border-ink-900 focus:bg-white transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase mb-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    What do you need?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleChange('project_type', type)}
                        className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                          formData.project_type === type
                            ? 'bg-ink-900 text-white border-ink-900'
                            : 'bg-ink-50 text-ink-500 border-ink-200 hover:border-ink-400'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase mb-2">
                    <DollarSign className="w-3.5 h-3.5" />
                    Budget
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {budgetRanges.map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => handleChange('budget', range)}
                        className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                          formData.budget === range
                            ? 'bg-ink-700 text-white border-ink-700'
                            : 'bg-ink-50 text-ink-500 border-ink-200 hover:border-ink-400'
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase mb-2">
                    <MessageSquare className="w-3.5 h-3.5" />
                    Project Details
                  </label>
                  <textarea
                    required
                    rows={4}
                    maxLength={5000}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell me about your product, timeline and goals."
                    className="w-full px-4 py-3 bg-ink-50 border border-ink-200 rounded-lg text-ink-900 placeholder-ink-400 focus:outline-none focus:border-ink-900 focus:bg-white transition-all text-sm resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-3 px-4 py-3 bg-crimson-50 border border-crimson-400/30 rounded-lg text-crimson-600 text-sm">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-ink-900 text-white font-semibold rounded-lg hover:bg-ink-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Start a Project
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
