'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Home, Users, Award } from 'lucide-react';

const DEFAULT_STATS = {
  title: 'Proven Track Record',
  subtitle: 'Excellence in Real Estate Since 2010',
  description:
    'Our commitment to exceptional service has earned us the trust of thousands of clients and recognition as a leading real estate agency.',
  statistics: [
    {
      id: '1',
      icon: 'Home',
      value: '2,500+',
      label: 'Properties Sold',
      description: 'Successfully closed transactions',
    },
    {
      id: '2',
      icon: 'Users',
      value: '4,200+',
      label: 'Happy Clients',
      description: 'Satisfied homeowners and investors',
    },
    {
      id: '3',
      icon: 'TrendingUp',
      value: '$850M+',
      label: 'Total Sales Volume',
      description: 'In property transactions',
    },
    {
      id: '4',
      icon: 'Award',
      value: '15+',
      label: 'Industry Awards',
      description: 'Recognition for excellence',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };

  const getIcon = (iconName: string) => {
    const iconProps = { className: 'h-8 w-8 text-primary' };
    switch (iconName) {
      case 'Home':
        return <Home {...iconProps} />;
      case 'Users':
        return <Users {...iconProps} />;
      case 'TrendingUp':
        return <TrendingUp {...iconProps} />;
      case 'Award':
        return <Award {...iconProps} />;
      default:
        return <Home {...iconProps} />;
    }
  };

  return (
    <section id="stats" className="bg-muted/30 text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {config.statistics.map((stat, idx) => (
            <Card
              key={stat.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-6">{getIcon(stat.icon)}</div>

                <div className="mb-4">
                  <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                    <span data-editable={`statistics[${idx}].value`}>{stat.value}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    <span data-editable={`statistics[${idx}].label`}>{stat.label}</span>
                  </h3>
                  <p className="text-muted-foreground">
                    <span data-editable={`statistics[${idx}].description`}>{stat.description}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-full">
            <Award className="h-5 w-5" />
            <span className="font-medium">Trusted by thousands of clients across the region</span>
          </div>
        </div>
      </div>
    </section>
  );
}
