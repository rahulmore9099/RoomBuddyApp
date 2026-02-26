import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  title = 'Room Buddy';
  subtitle = 'Find Your Perfect Rental Accommodation';
  
  features = [
    {
      icon: '🏠',
      title: 'Wide Range of Properties',
      description: 'Flats, Rooms, PG, Row Houses & Shared Accommodations'
    },
    {
      icon: '💰',
      title: 'No Brokerage Fee',
      description: 'Direct connection between owners and tenants'
    },
    {
      icon: '🤖',
      title: 'AI Assistant',
      description: 'Smart recommendations based on your preferences'
    },
    {
      icon: '📍',
      title: 'Location Based Search',
      description: 'Find properties near your preferred location'
    }
  ];
}
