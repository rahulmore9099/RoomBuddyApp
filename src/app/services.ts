import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  title = 'Our Services';
  
  services = [
    {
      icon: '🏘️',
      title: 'Property Listing',
      description: 'List your property for free and reach thousands of potential tenants. Complete control over your listing with real-time updates.',
      features: ['Free listing', 'Photo uploads', 'Detailed descriptions', 'Real-time vacancy updates']
    },
    {
      icon: '🔍',
      title: 'Smart Search',
      description: 'Advanced search filters to find your perfect accommodation based on location, budget, amenities, and property type.',
      features: ['Location-based search', 'Budget filters', 'Amenity selection', 'Property type filters']
    },
    {
      icon: '🤖',
      title: 'AI Assistant',
      description: 'Get personalized property recommendations and instant answers to your queries with our intelligent AI chatbot.',
      features: ['Smart recommendations', '24/7 availability', 'Budget suggestions', 'Instant responses']
    },
    {
      icon: '💳',
      title: 'Secure Payments',
      description: 'Multiple payment options with secure transaction processing. Pay rent, deposit, and maintenance charges hassle-free.',
      features: ['UPI payments', 'Card payments', 'Net banking', 'Payment history']
    },
    {
      icon: '🛎️',
      title: 'Amenities Management',
      description: 'Choose from various amenities like laundry, mess, housekeeping, and WiFi. Customize based on your needs.',
      features: ['Laundry service', 'Mess/Food', 'Housekeeping', 'WiFi/Internet']
    },
    {
      icon: '📍',
      title: 'Map Integration',
      description: 'View property locations on interactive maps. Check nearby facilities, calculate distances, and get directions.',
      features: ['Interactive maps', 'Nearby services', 'Distance calculator', 'Navigation']
    }
  ];
}
