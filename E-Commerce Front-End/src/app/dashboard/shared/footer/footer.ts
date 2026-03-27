import { Component } from '@angular/core';

@Component({
  selector: 'app-dash-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  currentYear = new Date().getFullYear();
}