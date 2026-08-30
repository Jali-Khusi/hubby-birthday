import {
  AfterViewInit,
  Component,
  OnDestroy
} from '@angular/core';
import { BirthdayCakeComponent } from '../../shared/components/birthday-cake/birthday-cake.component';


interface Particle {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
}

interface Balloon {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  colorClass: string;
  rotation: number;
}

interface Confetti {
  id: number;
  left: number;
  delay: number;
  duration: number;
  rotation: number;
  size: number;
  colorClass: string;
}

@Component({
  selector: 'app-birthday',
  standalone: true,
  imports: [
    BirthdayCakeComponent
  ],
  templateUrl: './birthday.component.html',
  styleUrl: './birthday.component.scss'
})
export class BirthdayComponent
  implements AfterViewInit, OnDestroy {

  showMessage = false;
  showCake = false;

  candlesBlown = false;
  showBalloons = false;
  showCelebration = false;

  /*
   * Birthday cake component appears after
   * the celebration has finished.
   */
  showBirthdayCake = false;

  hearts: Particle[] = [];
  sparkles: Particle[] = [];

  balloons: Balloon[] = [];
  confetti: Confetti[] = [];

  private timers: ReturnType<typeof setTimeout>[] = [];

  ngAfterViewInit(): void {
    this.startBirthdayExperience();
  }

  private startBirthdayExperience(): void {

    this.addTimer(() => {
      this.showMessage = true;
    }, 1600);

    this.addTimer(() => {
      this.showCake = true;

      this.createFloatingHearts();
      this.createSparkles();

    }, 3000);
  }

  blowCandles(): void {

    if (this.candlesBlown) {
      return;
    }

    this.candlesBlown = true;

    /*
     * Balloons start shortly after
     * candles disappear.
     */
    this.addTimer(() => {

      this.showBalloons = true;

      this.createBalloons();

    }, 700);


    /*
     * Celebration explosion.
     */
    this.addTimer(() => {

      this.showCelebration = true;

      this.createConfetti();

    }, 1300);


    /*
     * IMPORTANT:
     *
     * No popup.
     * No new page.
     * No overlay card.
     *
     * BirthdayCakeComponent smoothly
     * becomes visible after celebration.
     */
    this.addTimer(() => {

      this.showBirthdayCake = true;

    }, 5000);
  }

  private createFloatingHearts(): void {

    this.hearts = Array.from(
      { length: 18 },
      (_, index) => ({

        id: index,

        left: Math.random() * 90 + 5,

        top: Math.random() * 70 + 15,

        delay: Math.random() * 5,

        duration: 5 + Math.random() * 5,

        size: 10 + Math.random() * 14,

        rotation: -20 + Math.random() * 40

      })
    );
  }

  private createSparkles(): void {

    this.sparkles = Array.from(
      { length: 28 },
      (_, index) => ({

        id: index,

        left: Math.random() * 96 + 2,

        top: Math.random() * 80 + 8,

        delay: Math.random() * 4,

        duration: 2 + Math.random() * 3,

        size: 3 + Math.random() * 5,

        rotation: Math.random() * 90

      })
    );
  }

  private createBalloons(): void {

    const colors = [
      'pink',
      'peach',
      'lavender',
      'rose',
      'gold'
    ];

    this.balloons = Array.from(
      { length: 14 },
      (_, index) => ({

        id: index,

        left: 3 + Math.random() * 94,

        delay: Math.random() * 2,

        duration: 7 + Math.random() * 5,

        size: 42 + Math.random() * 22,

        colorClass: colors[index % colors.length],

        rotation: -12 + Math.random() * 24

      })
    );
  }

  private createConfetti(): void {

    const colors = [
      'pink',
      'peach',
      'purple',
      'gold',
      'cream'
    ];

    this.confetti = Array.from(
      { length: 90 },
      (_, index) => ({

        id: index,

        left: Math.random() * 100,

        delay: Math.random() * .9,

        duration: 2.5 + Math.random() * 3,

        rotation: Math.random() * 360,

        size: 5 + Math.random() * 7,

        colorClass: colors[index % colors.length]

      })
    );
  }

  private addTimer(
    callback: () => void,
    delay: number
  ): void {

    const timer = setTimeout(
      callback,
      delay
    );

    this.timers.push(timer);
  }

  ngOnDestroy(): void {

    this.timers.forEach(
      timer => clearTimeout(timer)
    );

  }
}