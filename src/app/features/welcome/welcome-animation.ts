export class WelcomeAnimation {

  private cleanupFunctions: Array<() => void> = [];

  /**
   * Start all welcome page animations
   */
  start(): void {
    this.createPetals();
    this.createHearts();
    this.createStars();
    this.createFireflies();
    this.createBirds();
    this.createButterflies();
  }

  /**
   * Remove generated animation elements
   */
  destroy(): void {
    this.cleanupFunctions.forEach(cleanup => cleanup());
    this.cleanupFunctions = [];
  }

  // =========================================================
  // ROSE PETALS
  // =========================================================

  private createPetals(): void {

    const container =
      document.querySelector('.petals-container');

    if (!container) {
      return;
    }

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 35; i++) {

      const petal =
        document.createElement('span');

      petal.className = 'animated-petal';

      petal.style.left =
        `${Math.random() * 100}%`;

      petal.style.animationDuration =
        `${7 + Math.random() * 9}s`;

      petal.style.animationDelay =
        `${Math.random() * 10}s`;

      petal.style.setProperty(
        '--petal-x',
        `${-80 + Math.random() * 160}px`
      );

      petal.style.setProperty(
        '--petal-rotate',
        `${Math.random() * 360}deg`
      );

      const size =
        7 + Math.random() * 8;

      petal.style.width =
        `${size}px`;

      petal.style.height =
        `${size * 0.62}px`;

      fragment.appendChild(petal);
    }

    container.appendChild(fragment);

    this.cleanupFunctions.push(() => {
      container.innerHTML = '';
    });
  }


  // =========================================================
  // FLOATING HEARTS
  // =========================================================

  private createHearts(): void {

    const container =
      document.querySelector('.hearts-container');

    if (!container) {
      return;
    }

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 14; i++) {

      const heart =
        document.createElement('span');

      heart.className =
        'animated-heart';

      heart.innerHTML = '♥';

      heart.style.left =
        `${Math.random() * 100}%`;

      heart.style.animationDuration =
        `${8 + Math.random() * 8}s`;

      heart.style.animationDelay =
        `${Math.random() * 10}s`;

      heart.style.fontSize =
        `${8 + Math.random() * 10}px`;

      fragment.appendChild(heart);
    }

    container.appendChild(fragment);

    this.cleanupFunctions.push(() => {
      container.innerHTML = '';
    });
  }


  // =========================================================
  // STARS
  // =========================================================

  private createStars(): void {

    const container =
      document.querySelector('.stars-container');

    if (!container) {
      return;
    }

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 45; i++) {

      const star =
        document.createElement('span');

      star.className =
        'animated-star';

      star.style.left =
        `${Math.random() * 100}%`;

      star.style.top =
        `${Math.random() * 100}%`;

      star.style.animationDelay =
        `${Math.random() * 5}s`;

      const size =
        1 + Math.random() * 3;

      star.style.width =
        `${size}px`;

      star.style.height =
        `${size}px`;

      fragment.appendChild(star);
    }

    container.appendChild(fragment);

    this.cleanupFunctions.push(() => {
      container.innerHTML = '';
    });
  }


  // =========================================================
  // FIREFLIES / MAGIC LIGHTS
  // =========================================================

  private createFireflies(): void {

    const container =
      document.querySelector('.fireflies-container');

    if (!container) {
      return;
    }

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 16; i++) {

      const firefly =
        document.createElement('span');

      firefly.className =
        'firefly';

      firefly.style.left =
        `${Math.random() * 100}%`;

      firefly.style.top =
        `${Math.random() * 100}%`;

      firefly.style.animationDuration =
        `${4 + Math.random() * 5}s`;

      firefly.style.animationDelay =
        `${Math.random() * 5}s`;

      fragment.appendChild(firefly);
    }

    container.appendChild(fragment);

    this.cleanupFunctions.push(() => {
      container.innerHTML = '';
    });
  }


  // =========================================================
  // FLYING BIRDS
  // =========================================================

  private createBirds(): void {

    const container =
      document.querySelector('.birds-container');

    if (!container) {
      return;
    }

    const birdGroup =
      document.createElement('div');

    birdGroup.className =
      'bird-group';

    birdGroup.innerHTML = `
      <span class="love-bird bird-a">
        <span class="bird-wing"></span>
      </span>

      <span class="love-bird bird-b">
        <span class="bird-wing"></span>
      </span>
    `;

    container.appendChild(birdGroup);

    this.cleanupFunctions.push(() => {
      container.innerHTML = '';
    });
  }


  // =========================================================
  // BUTTERFLIES
  // =========================================================

  private createButterflies(): void {

    const container =
      document.querySelector('.butterflies-container');

    if (!container) {
      return;
    }

    for (let i = 0; i < 3; i++) {

      const butterfly =
        document.createElement('div');

      butterfly.className =
        `animated-butterfly butterfly-${i + 1}`;

      butterfly.innerHTML = `
        <span class="butterfly-wing left-wing"></span>
        <span class="butterfly-body"></span>
        <span class="butterfly-wing right-wing"></span>
      `;

      container.appendChild(butterfly);
    }

    this.cleanupFunctions.push(() => {
      container.innerHTML = '';
    });
  }
}