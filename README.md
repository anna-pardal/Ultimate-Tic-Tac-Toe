# Ultimate-Tic-Tac-Toe
Have you ever imagined Tic Tac Toe with a strategic twist? Ultimate Tic Tac Toe in React is a project developed for the Script Languages course. Created by students as part of their programming work, it expands the classic game with more complex and dynamic mechanics, showcasing logic and strategy in action.

## Installation

This a React project. To run this project, follow this steps:
1. Install dependencies
```
npm install
```

2. Start the development server
```
npm start
```

This project will open in your browser
http://localhost:3000

Atualizei o three para uma versão mais recente
npm install three@latest


Para executar o projeto em produção:
```
docker-compose up
```

Para desenvolvimento com hot reload:
```
docker-compose --profile dev up app-dev
```

Build apenas a imagem
docker build -t ultimate-tic-tac-toe .

 Executar o container
docker run -p 3000:3000 ultimate-tic-tac-toe

 Parar os containers
docker-compose down