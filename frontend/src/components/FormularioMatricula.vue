<template>
  <v-app>
    <v-app-bar color="background" elevation="0">
      <template v-slot:prepend>
        <v-btn icon="mdi-arrow-left" color="primary" class="ml-2"></v-btn>
      </template>
      <v-app-bar-title class="font-weight-medium text-primary text-h6">
        Sistema Acadêmico
      </v-app-bar-title>
      <template v-slot:append>
        <v-avatar color="primary" variant="tonal" size="40" class="mr-4">
          <span class="text-subtitle-1 font-weight-bold">JR</span>
        </v-avatar>
      </template>
    </v-app-bar>

    <v-main class="bg-background">
      <v-container class="fill-height d-flex align-start align-md-center justify-center pt-4" fluid>
        
        <v-card 
          class="bubbly-card pa-6 pa-md-8" 
          width="100%" 
          max-width="450" 
          elevation="2" 
          color="surface"
        >
          
          <div class="d-flex flex-column align-center mb-8">
            <v-avatar color="primary" variant="tonal" size="80" class="mb-5 bubbly-avatar">
              <v-icon icon="mdi-google-circles-extended" color="primary" size="40"></v-icon>
            </v-avatar>
            
            <h1 class="text-h4 font-weight-medium text-center" style="color: #1D1B20; letter-spacing: -1px;">
              Nova Matrícula
            </h1>
            <p class="text-body-2 mt-2 text-center" style="color: #49454F;">
              Sincronizado com sua conta Google
            </p>
          </div>

          <v-alert v-if="mensagemSucesso" type="success" variant="tonal" class="mb-6 bubbly-alert" closable>
            {{ mensagemSucesso }}
          </v-alert>
          <v-alert v-if="mensagemErroApi" type="error" variant="tonal" class="mb-6 bubbly-alert" closable>
            {{ mensagemErroApi }}
          </v-alert>

          <v-form @submit.prevent="enviarMatricula">
            
            <v-text-field
              v-model="formulario.nome"
              label="Nome Completo"
              variant="outlined"
              color="primary"
              class="mb-3 bubbly-input"
              base-color="#49454F"
              prepend-inner-icon="mdi-account-outline"
              :error-messages="erros.nome"
              @input="limparErro('nome')"
            ></v-text-field>

            <v-text-field
              v-model="formulario.email"
              label="E-mail"
              type="email"
              variant="outlined"
              color="primary"
              class="mb-3 bubbly-input"
              base-color="#49454F"
              prepend-inner-icon="mdi-email-outline"
              :error-messages="erros.email"
              @input="limparErro('email')"
            ></v-text-field>

            <v-select
              v-model="formulario.cursoId"
              :items="cursos"
              item-title="nome"
              item-value="id"
              label="Curso Desejado"
              variant="outlined"
              color="primary"
              class="mb-6 bubbly-input"
              base-color="#49454F"
              prepend-inner-icon="mdi-book-education-outline"
              :error-messages="erros.cursoId"
              @update:model-value="limparErro('cursoId')"
              no-data-text="Carregando..."
            ></v-select>

            <div class="d-flex justify-center mt-6 mb-2">
              <v-btn
                type="submit"
                color="primary"
                size="x-large"
                class="rounded-pill px-10 text-none font-weight-bold bubbly-btn"
                :loading="carregando"
                elevation="0"
                height="60"
              >
                Confirmar Matrícula
              </v-btn>
            </div>
            
          </v-form>
        </v-card>

      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';

const formulario = reactive({ nome: '', email: '', cursoId: null });
const cursos = ref([]);
const erros = reactive({});
const carregando = ref(false);
const mensagemSucesso = ref('');
const mensagemErroApi = ref('');

const limparErro = (campo) => { if (erros[campo]) erros[campo] = ''; };

const validarFormulario = () => {
  let valido = true;
  Object.keys(erros).forEach(key => erros[key] = '');

  if (!formulario.nome || formulario.nome.length < 3) { erros.nome = 'Insira um nome válido'; valido = false; }
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formulario.email || !regexEmail.test(formulario.email)) { erros.email = 'Insira um e-mail válido'; valido = false; }
  if (!formulario.cursoId) { erros.cursoId = 'Selecione um curso'; valido = false; }
  return valido;
};

onMounted(async () => {
  try {
    const resposta = await fetch('http://localhost:3000/cursos');
    if (resposta.ok) cursos.value = await resposta.json();
    else mensagemErroApi.value = 'Não foi possível carregar os cursos.';
  } catch (error) { mensagemErroApi.value = 'Erro de conexão com a API.'; }
});

const enviarMatricula = async () => {
  mensagemSucesso.value = ''; mensagemErroApi.value = '';
  if (!validarFormulario()) return;
  carregando.value = true;
  try {
    const resposta = await fetch('http://localhost:3000/matricula', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nomeCompleto: formulario.nome, email: formulario.email, cursoId: formulario.cursoId })
    });
    const dados = await resposta.json();
    if (resposta.status === 201) {
      mensagemSucesso.value = dados.mensagem;
      formulario.nome = ''; formulario.email = ''; formulario.cursoId = null;
    } else { mensagemErroApi.value = dados.erro || 'Ocorreu um erro.'; }
  } catch (error) { mensagemErroApi.value = 'Erro de conexão ao enviar.'; } finally { carregando.value = false; }
};
</script>

<style scoped>
.bubbly-card { border-radius: 40px !important; }
.bubbly-avatar { border-radius: 28px !important; }
.bubbly-input :deep(.v-field) { border-radius: 24px !important; }
.bubbly-alert { border-radius: 24px !important; }
.bubbly-btn { font-size: 1.1rem !important; letter-spacing: 0.5px; }
</style>