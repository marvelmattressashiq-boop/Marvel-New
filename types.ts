import React from 'react';

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  quote: string;
}

export interface StatProps {
  value: string;
  label: string;
  description: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  delay: number;
}

export interface ProductSectionProps {
  title: string;
  description: string;
  items: string[];
  align: 'left' | 'right';
}