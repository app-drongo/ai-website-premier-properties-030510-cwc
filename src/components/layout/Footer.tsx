'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Premier Properties',
  tagline: 'Your Dream Home Awaits - Exceptional Properties, Exceptional Service',
  description:
    'Leading real estate agency specializing in luxury residential and commercial properties. We connect dreams with reality.',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Team', href: '/team' },
    { label: 'Careers', href: '/careers' },
  ],

  // Services Links
  serviceLinks: [
    { label: 'Buy Properties', href: '/buy' },
    { label: 'Sell Properties', href: '/sell' },
    { label: 'Property Management', href: '/management' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],

  // Contact Information
  contactInfo: {
    address: '123 Real Estate Blvd, Property City, PC 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@premierproperties.com',
  },

  // Social Media
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/premierproperties', icon: 'facebook' },
    { platform: 'Twitter', href: 'https://twitter.com/premierprops', icon: 'twitter' },
    { platform: 'Instagram', href: 'https://instagram.com/premierproperties', icon: 'instagram' },
  ],

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription:
    'Get the latest property listings and market insights delivered to your inbox.',
  newsletterPlaceholder: 'Enter your email address',
  newsletterButtonText: 'Subscribe',

  // Copyright
  copyrightText: '© 2024 Premier Properties. All rights reserved.',

  // Additional Links
  additionalText: 'Licensed Real Estate Broker | Equal Housing Opportunity',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'instagram':
        return <Instagram className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                <span data-editable="contactInfo.address" className="text-muted-foreground">
                  {config.contactInfo.address}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span data-editable="contactInfo.phone" className="text-muted-foreground">
                  {config.contactInfo.phone}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span data-editable="contactInfo.email" className="text-muted-foreground">
                  {config.contactInfo.email}
                </span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Company</h4>
            <ul className="space-y-2">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Services</h4>
            <ul className="space-y-2">
              {config.serviceLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`serviceLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`serviceLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">
              <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="space-y-2"
              data-form-id="693960b9f7685ff3afb9e5d9"
            >
              <input
                type="email"
                placeholder={config.newsletterPlaceholder}
                className="w-full px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                data-editable="newsletterPlaceholder"
              />
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
              </Button>
            </form>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              <span data-editable="additionalText">{config.additionalText}</span>
            </p>
          </div>

          {/* Social Links & Legal */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Legal Links */}
            <div className="flex gap-4">
              {config.legalLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-xs text-muted-foreground hover:text-primary"
                  onClick={() => handleLinkClick(link.href)}
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </div>

            {/* Social Media */}
            <div className="flex gap-3">
              {config.socialLinks.map((social, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="sm"
                  className="h-9 w-9 p-0 text-muted-foreground hover:text-primary hover:bg-accent"
                  onClick={() => handleLinkClick(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                  aria-label={social.platform}
                >
                  {renderSocialIcon(social.icon)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
