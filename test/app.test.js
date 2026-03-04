const App = require('../app/app');

describe('App', () => {
  let app;

  beforeEach(() => {
    app = new App();
  });

  describe('getGreeting()', () => {
    it('returns the first greeting by default', () => {
      expect(app.getGreeting()).toBe('Hello, World!');
    });
  });

  describe('getMessage()', () => {
    it('returns the welcome message', () => {
      expect(app.getMessage()).toBe('Welcome to your Vanilla JS app.');
    });
  });

  describe('nextGreeting()', () => {
    it('advances to the next greeting', () => {
      expect(app.nextGreeting()).toBe('Hola, Mundo!');
    });

    it('advances through all greetings', () => {
      app.nextGreeting(); // Hola, Mundo!
      expect(app.nextGreeting()).toBe('Bonjour, Monde!');
    });

    it('wraps around to the first greeting', () => {
      app.nextGreeting();
      app.nextGreeting();
      expect(app.nextGreeting()).toBe('Hello, World!');
    });
  });

  describe('currentIndex', () => {
    it('starts at 0', () => {
      expect(app.currentIndex).toBe(0);
    });

    it('increments on nextGreeting()', () => {
      app.nextGreeting();
      expect(app.currentIndex).toBe(1);
    });
  });
});
