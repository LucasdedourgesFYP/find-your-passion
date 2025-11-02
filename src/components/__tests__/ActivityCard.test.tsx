import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ActivityCard } from '../ActivityCard';

import type { Activity } from '@/types';

const mockActivity: Activity = {
  id: '1',
  title: 'Test Activity',
  description: 'Test description',
  category: {
    id: '1',
    name: 'Sports',
    slug: 'sports',
    icon: '🏃‍♂️',
    color: '#ef4444',
  },
  location: {
    id: '1',
    name: 'Test Location',
    address: '123 Test St',
    coordinates: { latitude: 0, longitude: 0 },
    city: 'Paris',
    country: 'France',
    postalCode: '75001',
  },
  images: ['https://example.com/image.jpg'],
  price: { amount: 50, currency: 'EUR', type: 'per_person' },
  duration: 120,
  difficulty: 'easy',
  tags: ['test', 'activity'],
  host: {
    id: '1',
    name: 'Test Host',
    rating: 4.5,
    reviewCount: 10,
    verified: true,
    languages: ['fr', 'en'],
  },
  availability: [],
  rating: 4.5,
  reviewCount: 10,
  capacity: 10,
  includes: ['Equipment'],
  requirements: ['None'],
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('ActivityCard', () => {
  it('renders correctly', () => {
    const { getByText } = render(
      <ActivityCard
        activity={mockActivity}
        onPress={jest.fn()}
      />
    );

    expect(getByText('Test Activity')).toBeTruthy();
    expect(getByText('avec Test Host')).toBeTruthy();
    expect(getByText('50€')).toBeTruthy();
  });

  it('handles press events', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <ActivityCard
        activity={mockActivity}
        onPress={onPress}
      />
    );

    fireEvent.press(getByTestId('activity-card'));
    expect(onPress).toHaveBeenCalled();
  });

  it('displays difficulty badge', () => {
    const { getByText } = render(
      <ActivityCard
        activity={mockActivity}
        onPress={jest.fn()}
      />
    );

    expect(getByText('Facile')).toBeTruthy();
  });

  it('displays tags', () => {
    const { getByText } = render(
      <ActivityCard
        activity={mockActivity}
        onPress={jest.fn()}
      />
    );

    expect(getByText('test')).toBeTruthy();
    expect(getByText('activity')).toBeTruthy();
  });

  it('handles like button press', () => {
    const { getByTestId } = render(
      <ActivityCard
        activity={mockActivity}
        onPress={jest.fn()}
      />
    );

    const heartButton = getByTestId('like-button');
    fireEvent.press(heartButton);
    
    // The heart icon should change from outline to filled
    // This would need to be tested with a more specific assertion
  });

  it('renders horizontal variant', () => {
    const { getByText } = render(
      <ActivityCard
        activity={mockActivity}
        onPress={jest.fn()}
        variant="horizontal"
      />
    );

    expect(getByText('Test Activity')).toBeTruthy();
    expect(getByText('50€')).toBeTruthy();
  });
});
