# Ultimate Tic-Tac-Toe

A strategic and dynamic implementation of the classic Tic-Tac-Toe game, developed with React.
This project was created as part of the Script Languages course and demonstrates practical application of React fundamentals, structured state management, modular component design, and deterministic game logic implementation.

Rather than being a learning tool about the game itself, this project represents the outcome of academic programming work, focusing on architecture, logic modeling, and interactive UI development.

## Overview

Ultimate Tic-Tac-Toe expands the traditional 3x3 board into a multi-layered strategic system that significantly increases gameplay complexity and planning requirements.

The application includes:

* **9x9 Grid Composed of 9 Sub-Boards** : The main board is divided into nine independent 3x3 boards. Each sub-board behaves like a normal Tic-Tac-Toe game but also contributes to the global win condition.

* **Focus Mechanic (Board Targeting Rule)** : Every move determines the sub-board where the next player must play. This constraint introduces forward-planning and positional strategy beyond the classic version.

* **Human vs Computer Mode** : Players may compete against another human or an automated CPU opponent. The CPU respects all rule constraints and executes valid moves automatically.

* **Turn Timer (99 Seconds)** : Each player has a limited time window to perform their move. This adds pacing and prevents stalled gameplay.

* **Optional 3D Visualization**: An alternative 3D rendering mode is implemented using React Three Fiber, providing an enhanced visual experience while preserving the same game logic.

The project prioritizes clean architecture, separation of concerns, reusable components, and predictable state transitions.

### Game Rules

1. **Player Setup**: Before the match begins, players enter their names and select whether the opponent will be another human or the Computer (CPU). The game only starts once configuration is complete.

2. **Gameplay Flow**

   * Player 1 starts and may play in any available sub-board.
   * The position selected inside a sub-board determines the sub-board where the next player must play.
   * If the targeted sub-board has already been won or is full, the next player may choose any available sub-board.

This rule creates a layered constraint system that transforms simple turns into strategic decisions.

3. **Winning Condition**

   * A sub-board is won when a player aligns three symbols horizontally, vertically, or diagonally.
   * The entire game is won when a player claims three sub-boards in a row on the main board (horizontal, vertical, or diagonal).

This introduces a meta-level victory condition that requires managing both local and global board states simultaneously.

4. **Computer Behavior (CPU)**
The CPU opponent:

   * Plays strictly within valid rule constraints.
   * Respects enforced sub-board targeting.
   * Waits 3 seconds before executing a move to simulate natural pacing.

The current implementation prioritizes correctness and clarity rather than advanced AI heuristics.


## Installation

This project uses Docker to ensure consistent execution across different operating systems and environments. Running through containers guarantees that dependencies and configurations remain stable.

Clone the repository and use one of the following approaches:

### Docker Compose (Production)
Runs the application in a production-ready containerized environment:

```bash
docker compose up
```

### Docker Compose (Development with hot reload)
Starts the application in development mode with live reload enabled for code changes:

```bash
docker compose --profile dev up app-dev
```

### Manual Docker Build
Alternatively, you may build and run the container manually:
```bash
docker build -t ultimate-tic-tac-toe .
docker run -p 3000:3000 ultimate-tic-tac-toe
```

### Stopping and Cleaning Containers
To stop containers and remove associated volumes and networks:
```bash
docker compose down
docker volume prune -f
docker network prune -f
```

### Local Development
If Docker is not installed, the project can be executed using Node.js:

```bash
npm install
npm start
```
The application will run at:
[http://localhost:3000](http://localhost:3000)


## Project Architecture

The project follows a modular structure inspired by standard React application organization. Responsibilities are clearly divided between UI components, state logic, and global application flow control.

Additional technical documentation is available here:
- [Project Development Documentation](./docs/documentation.md#documentation)


## Authors

This project was developed in 2022 by:

- [Ana Pardal](https://github.com/anna-pardal)
- [Francisco Malva](https://github.com/francisco-malva)


## License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for full licensing details.
