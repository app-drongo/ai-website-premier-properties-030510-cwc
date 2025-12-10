'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Ready to Find Your Dream Home?',
  subtitle: 'Get in touch with our expert team today',
  description:
    "Whether you're buying, selling, or investing, our experienced real estate professionals are here to guide you through every step of your property journey.",
  formTitle: 'Send us a Message',
  nameLabel: 'Full Name',
  emailLabel: 'Email Address',
  phoneLabel: 'Phone Number',
  messageLabel: 'Tell us about your property needs',
  submitText: 'Send Message',
  officeTitle: 'Visit Our Office',
  officeAddress: '123 Premium Boulevard, Suite 200',
  officeCity: 'Downtown District, NY 10001',
  contactMethods: [
    {
      icon: 'phone',
      label: 'Call Us',
      value: '(555) 123-4567',
      description: 'Mon-Fri 9AM-7PM, Sat 10AM-5PM',
    },
    {
      icon: 'mail',
      label: 'Email Us',
      value: 'info@dreamhomerealty.com',
      description: 'We respond within 2 hours',
    },
    {
      icon: 'clock',
      label: 'Office Hours',
      value: 'Monday - Saturday',
      description: '9:00 AM - 7:00 PM',
    },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'phone':
        return <Phone className="h-5 w-5" />;
      case 'mail':
        return <Mail className="h-5 w-5" />;
      case 'clock':
        return <Clock className="h-5 w-5" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6">
                <span data-editable="formTitle">{config.formTitle}</span>
              </h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="693960daf7685ff3afb9e5dc"
              >
                <div className="space-y-2">
                  <Label htmlFor="name">
                    <span data-editable="nameLabel">{config.nameLabel}</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={e => handleInputChange('name', e.target.value)}
                    className="bg-background text-foreground border-border"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    <span data-editable="emailLabel">{config.emailLabel}</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={e => handleInputChange('email', e.target.value)}
                    className="bg-background text-foreground border-border"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    <span data-editable="phoneLabel">{config.phoneLabel}</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={e => handleInputChange('phone', e.target.value)}
                    className="bg-background text-foreground border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">
                    <span data-editable="messageLabel">{config.messageLabel}</span>
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={e => handleInputChange('message', e.target.value)}
                    className="bg-background text-foreground border-border min-h-[120px]"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="h-4 w-4" />
                      <span data-editable="submitText">{config.submitText}</span>
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Office Location */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-foreground/10 p-3 rounded-lg">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      <span data-editable="officeTitle">{config.officeTitle}</span>
                    </h3>
                    <p className="text-primary-foreground/90 mb-1">
                      <span data-editable="officeAddress">{config.officeAddress}</span>
                    </p>
                    <p className="text-primary-foreground/90">
                      <span data-editable="officeCity">{config.officeCity}</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Methods */}
            <div className="space-y-4">
              {config.contactMethods.map((method, idx) => (
                <Card key={idx} className="bg-card text-card-foreground">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                        {getIcon(method.icon)}
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">
                          <span data-editable={`contactMethods[${idx}].label`}>{method.label}</span>
                        </h4>
                        <p className="text-foreground font-medium mb-1">
                          <span data-editable={`contactMethods[${idx}].value`}>{method.value}</span>
                        </p>
                        <p className="text-muted-foreground text-sm">
                          <span data-editable={`contactMethods[${idx}].description`}>
                            {method.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
