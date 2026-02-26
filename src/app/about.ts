import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  title = 'About Room Buddy';
  
  features = [
    {
      icon: '🎯',
      title: 'Our Mission',
      description: 'To simplify the rental accommodation search process by connecting property owners directly with tenants, eliminating brokerage fees and unnecessary hassles.'
    },
    {
      icon: '👥',
      title: 'Direct Connection',
      description: 'We provide a platform where property owners and tenants can connect directly, ensuring transparency and trust in every transaction.'
    },
    {
      icon: '🔒',
      title: 'Secure Platform',
      description: 'Your data and transactions are protected with industry-standard security measures, ensuring a safe experience for all users.'
    },
    {
      icon: '🌟',
      title: 'Quality Listings',
      description: 'All properties are verified to ensure you get accurate information and genuine listings every time.'
    }
  ];
  
  stats = [
    { value: '10,000+', label: 'Properties Listed' },
    { value: '50,000+', label: 'Happy Tenants' },
    { value: '25+', label: 'Cities Covered' },
    { value: '0%', label: 'Brokerage Fee' }
  ];
}
