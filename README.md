# Memory Game

A fun and interactive memory card game built with React and Vite. Test your memory skills by flipping cards to find matching pairs!

## Features

- **Card Flipping Animation**: Smooth animations when flipping cards.
- **Score Tracking**: Keep track of your moves and time.
- **Win Detection**: Celebrate when you match all pairs!
- **Responsive Design**: Works on desktop and mobile devices.
- **Easy Restart**: Start a new game anytime.

## Technologies Used

- **React**: For building the user interface.
- **Vite**: For fast development and building.
- **CSS**: For styling and animations.
- **JavaScript (ES6+)**: For game logic.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Khayyal-AbaAlkheyl/React.git
   cd React
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` to play the game.

## How to Play

1. Click on a card to flip it and reveal the image.
2. Click on another card to find its match.
3. If the cards match, they stay flipped; otherwise, they flip back after a short delay.
4. Continue until all pairs are matched.
5. Try to complete the game in the fewest moves possible!

## Project Structure

```
src/
├── components/
│   ├── Card.jsx          # Individual card component
│   ├── GameHeader.jsx    # Header with score and restart
│   └── WinMessage.jsx    # Win celebration message
├── hooks/
│   └── useGameLogic.js   # Custom hook for game logic
├── App.jsx               # Main app component
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## Contributing

Feel free to fork the repository and submit pull requests. Suggestions and improvements are welcome!

## License

This project is open source and available under the [MIT License](LICENSE).
