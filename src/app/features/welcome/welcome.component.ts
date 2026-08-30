import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormsModule
} from '@angular/forms';

import {
  Router
} from '@angular/router';

import {
  WelcomeAnimation
} from './welcome-animation';


@Component({
  selector: 'app-welcome',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './welcome.component.html',

  styleUrl: './welcome.component.scss'
})
export class WelcomeComponent
  implements AfterViewInit, OnDestroy {


  // =========================================================
  // PASSWORD
  // =========================================================

  birthdayCode = '';

  /**
   * Your secret code
   */
  private readonly secretCode =
    'Golu123';


  // =========================================================
  // STATES
  // =========================================================

  showError = false;

  isUnlocking = false;

  showPassword = false;

  catHappy = false;


  // =========================================================
  // VIDEO
  // =========================================================

  @ViewChild('birthdayVideo')
  birthdayVideo?: ElementRef<HTMLVideoElement>;


  // =========================================================
  // ANIMATION
  // =========================================================

  private animation =
    new WelcomeAnimation();


  constructor(
    private router: Router
  ) {}


  // =========================================================
  // AFTER VIEW INIT
  // =========================================================

  ngAfterViewInit(): void {

    /*
     * Start our custom animation system
     */

    setTimeout(() => {

      this.animation.start();

    }, 100);


    /*
     * Start video
     */

    this.playVideo();

  }


  // =========================================================
  // VIDEO
  // =========================================================

  private playVideo(): void {

    const video =
      this.birthdayVideo?.nativeElement;

    if (!video) {
      return;
    }

    video.muted = true;

    video.playsInline = true;

    const playPromise =
      video.play();

    if (playPromise !== undefined) {

      playPromise.catch(() => {

        /*
         * Some browsers may block autoplay.
         * The video will still be available
         * when the user interacts with the page.
         */

        console.log(
          'Video autoplay was blocked.'
        );

      });

    }
  }


  // =========================================================
  // PASSWORD VISIBILITY
  // =========================================================

  togglePassword(): void {

    this.showPassword =
      !this.showPassword;

  }

 isClicked = false;



  openBirthday(): void {

    if (this.isClicked) {
      return;
    }

    // Cat smiles
    this.isClicked = true;

    // Navigate after smile animation
    setTimeout(() => {
      this.router.navigate(['/birthday']);
    }, 1000);
  }
  // =========================================================
  // UNLOCK
  // =========================================================

  unlockSurprise(): void {

    this.showError = false;

    const enteredCode =
      this.birthdayCode.trim();


    if (!enteredCode) {

      this.showError = true;

      this.shakeCard();

      return;
    }


    if (
      enteredCode.toLowerCase() !==
      this.secretCode.toLowerCase()
    ) {

      this.showError = true;

      this.shakeCard();

      return;
    }


    /*
     * Correct password
     */

    this.isUnlocking = true;


    /*
     * Add magical effect
     */

    document.body.classList.add(
      'opening-surprise'
    );


    setTimeout(() => {

      this.router.navigate([
        '/birthday'
      ]);

    }, 1200);

  }


  // =========================================================
  // SHAKE CARD
  // =========================================================

  private shakeCard(): void {

    const card =
      document.querySelector(
        '.surprise-card'
      );

    if (!card) {
      return;
    }

    card.classList.remove('shake-card');

    void (
      card as HTMLElement
    ).offsetWidth;

    card.classList.add('shake-card');

  }


  // =========================================================
  // CAT
  // =========================================================

  catClicked(): void {

    this.catHappy = true;

    const container =
      document.querySelector(
        '.cat-message'
      );

    if (container) {

      container.classList.add(
        'show'
      );

    }


    /*
     * Create little hearts
     */

    this.createCatHearts();


    setTimeout(() => {

      this.catHappy = false;

      if (container) {

        container.classList.remove(
          'show'
        );

      }

    }, 2500);

  }


  // =========================================================
  // CAT HEARTS
  // =========================================================

  private createCatHearts(): void {

    const cat =
      document.querySelector(
        '.cute-cat'
      );

    if (!cat) {
      return;
    }

    for (let i = 0; i < 5; i++) {

      const heart =
        document.createElement('span');

      heart.className =
        'cat-heart';

      heart.innerHTML = '♥';

      heart.style.setProperty(
        '--x',
        `${-30 + Math.random() * 60}px`
      );

      heart.style.setProperty(
        '--delay',
        `${i * 0.1}s`
      );

      cat.appendChild(heart);


      setTimeout(() => {

        heart.remove();

      }, 1800);

    }

  }


  // =========================================================
  // DESTROY
  // =========================================================

  ngOnDestroy(): void {

    this.animation.destroy();

  }

}