<script setup lang="js">
import { ref } from 'vue';

const textInput = ref('');
const voice = ref('pt-BR_IsabelaV3Voice'); 
const isLoading = ref(false);
const errorMessage = ref(null);
const audioSource = ref(null);

const BACKEND_URL = 'http://localhost:3000/synthesize'; 

async function generateSpeech() {
  errorMessage.value = null;
  audioSource.value = null;
  isLoading.value = true;

  if (!textInput.value) {
    errorMessage.value = 'Por favor, insira algum texto para a síntese.';
    isLoading.value = false;
    return;
  }

  try {
    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', 
      },
      body: JSON.stringify({
        text: textInput.value,
        voice: voice.value,
        accept: 'audio/mp3', 
      }),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({ 
          error: `Erro HTTP ${response.status}.` 
      }));
      throw new Error(errorBody.error || 'Falha na comunicação com o servidor TTS.');
    }

    const audioBlob = await response.blob();
    const url = URL.createObjectURL(audioBlob);
    
    audioSource.value = url;

  } catch (error) {
    errorMessage.value = error.message;
    console.error('Erro na síntese:', error);
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="max-w-xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-lg border border-gray-200">
    <h1 class="text-3xl font-bold text-gray-800 mb-4 text-center">
      IBM Watson TTS
    </h1>
    <p class="text-gray-500 mb-6 text-center">Serviço de TTS (Text-To-Speech) com a tecnologia da IBM.</p>

    <textarea 
      v-model="textInput"
      placeholder="Digite o texto que deseja converter em voz..."
      rows="5"
      class="w-full p-3 mb-4 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
    ></textarea>

    <div class="flex justify-between items-center mb-6">
      <label for="voice-select" class="text-gray-700 font-medium">Voz:</label>
      <p>pt-BR_IsabelaV3Voice</p>
    </div>

    <button 
      @click="generateSpeech" 
      :disabled="isLoading || !textInput"
      class="w-full py-3 px-4 rounded-md font-semibold transition-colors duration-200"
      :class="{
        'bg-indigo-600 hover:bg-indigo-700 text-white': !isLoading,
        'bg-gray-400 cursor-not-allowed text-gray-700': isLoading
      }"
    >
      {{ isLoading ? 'Gerando Áudio...' : 'Converter para Áudio' }}
    </button>

    <p v-if="errorMessage" class="mt-4 p-3 bg-red-100 text-red-700 border border-red-400 rounded-md">
      Erro: {{ errorMessage }}
    </p>

    <div v-if="audioSource" class="mt-6 pt-4 border-t border-gray-200 text-center">
      <h2 class="text-xl font-medium text-gray-700 mb-3">Áudio Gerado:</h2>
      <audio :src="audioSource" controls autoplay class="w-full"></audio>
    </div>
  </div>
</template>
