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
  Router
} from '@angular/router';

import {
  WelcomeAnimation
} from './welcome-animation';


@Component({
  selector: 'app-welcome',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './welcome.component.html',

  styleUrl: './welcome.component.scss'
})
export class WelcomeComponent
  implements AfterViewInit, OnDestroy {


  // =========================================================
  // STATES
  // =========================================================

  isUnlocking = false;

  catHappy = false;

  isClicked = false;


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


  // =========================================================
  // CONSTRUCTOR
  // =========================================================

  constructor(
    private router: Router
  ) {}


  // =========================================================
  // AFTER VIEW INIT
  // =========================================================

  ngAfterViewInit(): void {

    // Start background animations
    setTimeout(() => {

      this.animation.start();

    }, 100);


    // Start video
    this.startVideo();

  }


  // =========================================================
  // VIDEO
  // =========================================================

  private startVideo(): void {

    const video =
      this.birthdayVideo?.nativeElement;

    if (!video) {
      return;
    }


    // Video settings
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;


    /*
     * First try to play WITH sound.
     *
     * Some browsers will block this because
     * the user has not interacted with the page yet.
     */

    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;


    video.play()
      .then(() => {

        console.log(
          '🎵 Video started with sound'
        );

      })
      .catch(() => {

        /*
         * Browser blocked autoplay with sound.
         *
         * Start muted instead.
         */

        console.log(
          '🔇 Browser blocked autoplay with sound. Starting muted.'
        );


        video.muted = true;
        video.defaultMuted = true;


        video.play()
          .catch(() => {

            console.log(
              'Video autoplay was blocked.'
            );

          });

      });

  }


  // =========================================================
  // UNMUTE VIDEO AFTER USER INTERACTION
  // =========================================================

  private unmuteVideo(): void {

    const video =
      this.birthdayVideo?.nativeElement;

    if (!video) {
      return;
    }


    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;


    video.play()
      .then(() => {

        console.log(
          '🔊 Video unmuted and playing'
        );

      })
      .catch((error) => {

        console.log(
          'Could not unmute video:',
          error
        );

      });

  }


  // =========================================================
  // OPEN BIRTHDAY
  // =========================================================

  openBirthday(): void {

    if (this.isClicked) {
      return;
    }


    /*
     * This is a real user click.
     *
     * Therefore browser allows us to
     * unmute the video here.
     */

    this.unmuteVideo();


    // Cat smiles
    this.isClicked = true;


    // Button loading animation
    this.isUnlocking = true;


    /*
     * Magical opening effect
     */

    document.body.classList.add(
      'opening-surprise'
    );


    /*
     * Navigate after animation
     */

    setTimeout(() => {

      this.router.navigate([
        '/birthday'
      ]);

    }, 1000);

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


    // Create little hearts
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
        document.createElement(
          'span'
        );


      heart.className =
        'cat-heart';


      heart.innerHTML =
        '♥';


      heart.style.setProperty(
        '--x',
        `${-30 + Math.random() * 60}px`
      );


      heart.style.setProperty(
        '--delay',
        `${i * 0.1}s`
      );


      cat.appendChild(
        heart
      );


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