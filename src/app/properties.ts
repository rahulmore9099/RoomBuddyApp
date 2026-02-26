import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-properties',
  imports: [RouterLink],
  templateUrl: './properties.html',
  styleUrl: './properties.css'
})
export class PropertiesComponent {
  title = 'Browse Properties';
}
