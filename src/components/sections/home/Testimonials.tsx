'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  title: 'What Our Clients Say',
  subtitle: 'Real experiences from satisfied homeowners',
  testimonials: [
    {
      id: '1',
      name: 'Sarah Johnson',
      role: 'First-time Homebuyer',
      content:
        "The team made buying my first home an absolute breeze. Their expertise and dedication helped me find the perfect property within my budget. I couldn't be happier with my new home!",
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      imageAlt: 'Sarah Johnson portrait',
      location: 'Downtown Condo',
    },
    {
      id: '2',
      name: 'Michael Chen',
      role: 'Property Investor',
      content:
        'Outstanding service from start to finish. They understood exactly what I was looking for in an investment property and delivered beyond my expectations. Their market knowledge is unmatched.',
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      imageAlt: 'Michael Chen portrait',
      location: 'Luxury Villa',
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      role: 'Family Relocating',
      content:
        'Moving across the country was stressful, but this agency made the home buying process seamless. They went above and beyond to ensure we found the perfect family home in our new city.',
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      imageAlt: 'Emily Rodriguez portrait',
      location: 'Suburban Home',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'fill-muted text-muted'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="w-8 h-8 text-primary opacity-60" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].content`}>
                    "{testimonial.content}"
                  </span>
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Image
                      src={testimonial.imageUrl}
                      alt={testimonial.imageAlt}
                      width={56}
                      height={56}
                      className="rounded-full object-cover border-2 border-border"
                      data-editable-src={`testimonials[${idx}].imageUrl`}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                    </p>
                    <p className="text-xs text-primary font-medium mt-1">
                      <span data-editable={`testimonials[${idx}].location`}>
                        {testimonial.location}
                      </span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary rounded-full">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-medium">Trusted by 500+ Happy Homeowners</span>
            <Star className="w-5 h-5 fill-current" />
          </div>
        </div>
      </div>
    </section>
  );
}
