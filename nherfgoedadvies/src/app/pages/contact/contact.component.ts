import { Component, OnInit } from '@angular/core';

const FIVE_HOURS_IN_MS = 18_000_000;

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  isPopupVisible: boolean = true; // Controls the visibility of the popup
  private formStartTime: number = 0; // Time when the form becomes active

  constructor() { }

  ngOnInit(): void {
    // Set the start time when the component initializes
    this.formStartTime = Date.now();
  }

  closePopup(): void {
    this.isPopupVisible = false; // Hides the popup when called
  }

  handleFormSubmit(event: Event): void {
    const currentTime = Date.now();
    const elapsedTime = currentTime - this.formStartTime;

    const honeypotField = (document.getElementById('extraField') as HTMLInputElement)?.value;

    if (honeypotField?.trim() !== '' || elapsedTime < FIVE_HOURS_IN_MS) {
      alert('Het formulier is al verzonden. Probeer later opnieuw.');
      event.preventDefault();
    }
  }
}