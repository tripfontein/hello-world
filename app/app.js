class App {
  constructor() {
    this.greetings = ['Hello, World!', 'Hola, Mundo!', 'Bonjour, Monde!'];
    this.currentIndex = 0;
  }

  getGreeting() {
    return this.greetings[this.currentIndex];
  }

  getMessage() {
    return 'Welcome to your Vanilla JS app.';
  }

  nextGreeting() {
    this.currentIndex = (this.currentIndex + 1) % this.greetings.length;
    return this.getGreeting();
  }

  init() {
    const greetingEl = document.getElementById('greeting');
    const messageEl = document.getElementById('message');
    const btnToggle = document.getElementById('btn-toggle');

    greetingEl.textContent = this.getGreeting();
    messageEl.textContent = this.getMessage();

    btnToggle.addEventListener('click', () => {
      greetingEl.textContent = this.nextGreeting();
    });
  }
}

if (typeof module !== 'undefined') {
  module.exports = App;
}
