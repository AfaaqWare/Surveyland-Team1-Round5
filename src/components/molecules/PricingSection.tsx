import React from 'react';
import Button from '@/components/atoms/Button';
import Title from '@/components/atoms/Title';
import Text from '@/components/atoms/Text';
import TextHighlight from '@/components/atoms/TextHighlight';

interface PricingPlan {
  name: string;
  items: {
    label: string;
    highlight?: boolean;
  }[];
  ctaText: string;
  ctaVariant?: 'primary' | 'secondary' | 'ghost' | 'outline1'; 
}

export default function PricingSection() {
  const plans: PricingPlan[] = [
    {
      name: 'Basic',
      items: [
        { label: 'Free forever' },
        { label: '100 responses' }
      ],
      ctaText: 'Get Started',
      ctaVariant: 'outline1' 
    },
    {
      name: 'Plus',
      items: [
        { label: '$50 /month', highlight: true },
        { label: '1,000 responses' }
      ],
      ctaText: 'Choose Plus',
      ctaVariant: 'outline1'
    },
    {
      name: 'Business',
      items: [
        { label: '$83 /month', highlight: true },
        { label: '10,000 responses' }
      ],
      ctaText: 'Go Business',
      ctaVariant: 'primary'
    }
  ];

  return (
    <section className="py-16 ds-bg">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <Title size="lg" center className="font-bold mb-4 text-4xl md:text-5xl">
            A Plan for Every Team's Journey
          </Title>
          <Text variant="disabled" center className="text-lg max-w-2xl mx-auto">
            No hidden fees. Choose the plan that fits your needs
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className="p-6 ds-bg ds-shadow-lg space-y-4 text-center rounded-2xl"
            >
              <Title size="md" center className="font-semibold text-xl mb-4">
                {plan.name}
              </Title>

              <div className="space-y-2 mb-6">
                {plan.items.map((item, idx) => (
                  <div key={idx} className="text-center">
                    {item.highlight ? (
                      <TextHighlight className="font-semibold text-lg">
                        {item.label}
                      </TextHighlight>
                    ) : (
                      <Text variant="disabled" className="text-sm">
                        {item.label}
                      </Text>
                    )}
                  </div>
                ))}
              </div>

              <Button
                variant={plan.ctaVariant}
                size="md"
                isRounded={false}
                center
                className="w-full"
              >
                {plan.ctaText}
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="ghost"
            size="md"
            isRounded={false}
            center
            className="text-gray-600 hover:text-gray-900"
          >
            Not sure? See all pricing options →
          </Button>
        </div>
      </div>
    </section>
  );
}