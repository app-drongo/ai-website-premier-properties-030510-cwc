'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Users, Award, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_ABOUT = {
  title: 'About Premier Properties',
  subtitle: 'Your trusted partner in real estate excellence',
  description:
    'With over 15 years of experience in the real estate market, Premier Properties has established itself as a leader in connecting buyers with their dream homes and helping sellers achieve their goals. Our team of dedicated professionals combines market expertise with personalized service to deliver exceptional results.',
  features: [
    {
      icon: 'Building2',
      title: 'Market Expertise',
      description: 'Deep knowledge of local markets and property values to guide your decisions',
    },
    {
      icon: 'Users',
      title: 'Personalized Service',
      description: 'Dedicated agents who understand your unique needs and preferences',
    },
    {
      icon: 'Award',
      title: 'Proven Results',
      description: 'Track record of successful transactions and satisfied clients',
    },
  ],
  imageUrl:
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop',
  imageAlt: 'Modern real estate office with professional team',
  missionTitle: 'Our Mission',
  missionText:
    'To transform the real estate experience by combining cutting-edge technology with personalized service, ensuring every client finds their perfect property match.',
  valuesTitle: 'Our Values',
  values: ['Integrity & Transparency', 'Client-First Approach', 'Market Innovation'],
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

const getIcon = (iconName: string) => {
  const icons = {
    Building2: Building2,
    Users: Users,
    Award: Award,
    TrendingUp: TrendingUp,
  };
  const IconComponent = icons[iconName as keyof typeof icons] || Building2;
  return <IconComponent className="h-8 w-8 text-primary" />;
};

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-foreground/80 max-w-4xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-16 lg:grid-cols-2 items-center mb-20">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                data-editable-src="imageUrl"
                width={600}
                height={400}
                className="w-full h-[400px] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>

          {/* Features */}
          <div className="order-1 lg:order-2 space-y-8">
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 p-3 bg-primary/10 rounded-xl">
                      {getIcon(feature.icon)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">
                        <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        <span data-editable={`features[${idx}].description`}>
                          {feature.description}
                        </span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission & Values Section */}
        <div className="grid gap-12 md:grid-cols-2">
          {/* Mission */}
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="h-8 w-8" />
                <h3 className="text-2xl font-bold">
                  <span data-editable="missionTitle">{config.missionTitle}</span>
                </h3>
              </div>
              <p className="text-primary-foreground/90 leading-relaxed text-lg">
                <span data-editable="missionText">{config.missionText}</span>
              </p>
            </CardContent>
          </Card>

          {/* Values */}
          <Card className="bg-secondary text-secondary-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">
                <span data-editable="valuesTitle">{config.valuesTitle}</span>
              </h3>
              <div className="space-y-4">
                {config.values.map((value, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                    <Badge variant="outline" className="text-base py-2 px-4 border-border">
                      <span data-editable={`values[${idx}]`}>{value}</span>
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
