# Serviço de Text to Speech

Esse serviço processa texto em áudio utilizando os serviços de TTS da IBM Watson.

## Server
O server/backend foi construído com [ExpressJS](https://expressjs.com/), e é responsável por autenticar e configurar o endpoint que recebe o texto a ser convertido. 

As configurações de `API_KEY`, `PORT` e `URL` são definidas no arquivo `.env`

### Para iniciar o server:
```sh
npm install
```

### Para o ambiente de dev usando Nodemon
```sh
npm run dev
```

### Para produção
```sh
npm start
```

## Cliente
O cliente/frontend foi construído utilizando [Vue.js](https://vuejs.org/), com o formato de `<script setup>` e _Composition API_ e [tailwindcss](https://tailwindcss.com/). 

### Para iniciar o frontend:
```sh
npm install
```

### Compila e faz Hot-reload no ambiente de dev

```sh
npm run dev
```

### Compila para produção

```sh
npm run build
```
