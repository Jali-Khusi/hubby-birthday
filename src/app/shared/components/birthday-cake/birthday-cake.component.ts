import { Component } from '@angular/core';

@Component({
  selector: 'app-birthday-cake',
  standalone: true,
  templateUrl: './birthday-cake.component.html',
  styleUrls: ['./birthday-cake.component.scss']
})
export class BirthdayCakeComponent {

  imageError(event: Event): void {

    const image = event.target as HTMLImageElement;

    image.style.display = 'none';

  }

}