import TextToSpeechV1 from 'ibm-watson/text-to-speech/v1.js';
import { IamAuthenticator } from 'ibm-watson/auth/index.js';
import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors())

// Configuração do IBM Watson
const apikey = process.env.API_KEY;
const url = process.env.URL; // Usando o de Dallas

// Inicia o cliente com as credenciais definidas no .env
const textToSpeech = new TextToSpeechV1({
  authenticator: new IamAuthenticator({
    apikey: apikey,
  }),
  serviceUrl: url,
});

// Rotas
app.post('/synthesize', async (req, res) => {
  const { text, voice, accept } = req.body;

  if (!text || typeof text !== 'string') {
    return res.status(400).send({
      error: 'O campo "text" é obrigatório.'
    });
  }

  const synthesizeParams = {
    text: text,
    accept: 'audio/mp3',
    voice: 'pt-BR_IsabelaV3Voice'
  };

  // Chama a API e aguarda a resposta
  try {
    const response = await textToSpeech.synthesize(synthesizeParams);
    res.set('Content-type', synthesizeParams.accept);
    response.result.pipe(res);

  } catch (error) {
    console.error("Erro ao sintetizar a fala:", error.message || error);
    res.status(500).send({
      error: "Falha ao sintetizar o áudio.",
      details: error.message
    })
  }

});

// Inicialização do servidor
app.listen(port, () => {
  console.log(`Servidor TTS rodando na porta:${port}`)
})