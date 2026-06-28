<template>
  <div class="min-h-screen bg-pokemon-light">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="text-center mb-12">
        <div class="text-6xl mb-4">⚡</div>
        <h1 class="text-4xl font-bold text-pokemon-text mb-4">Sobre o Projeto</h1>
        <p class="text-xl text-gray-600">Uma evolução premium da Pokédex DIO</p>
      </div>

      <div class="space-y-8">
        <div class="bg-white rounded-2xl shadow-card border border-pokemon-border p-8">
          <h2 class="text-2xl font-bold text-pokemon-text mb-4">🎯 Objetivo</h2>
          <p class="text-gray-600 leading-relaxed">
            Este projeto foi desenvolvido como desafio prático da DIO (Digital Innovation One)
            para demonstrar domínio de Vue 3, TypeScript, consumo de API, estado global,
            rotas dinâmicas e boas práticas de desenvolvimento front-end.
          </p>
        </div>

        <div class="bg-white rounded-2xl shadow-card border border-pokemon-border p-8">
          <h2 class="text-2xl font-bold text-pokemon-text mb-4">🚀 Tecnologias</h2>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <span class="text-2xl">💚</span>
              <div>
                <div class="font-bold">Vue 3</div>
                <div class="text-sm text-gray-500">Composition API</div>
              </div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <span class="text-2xl">🔵</span>
              <div>
                <div class="font-bold">TypeScript</div>
                <div class="text-sm text-gray-500">Tipagem forte</div>
              </div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <span class="text-2xl">⚡</span>
              <div>
                <div class="font-bold">Vite</div>
                <div class="text-sm text-gray-500">Build tool</div>
              </div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <span class="text-2xl">🎨</span>
              <div>
                <div class="font-bold">Tailwind CSS</div>
                <div class="text-sm text-gray-500">Utility-first</div>
              </div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <span class="text-2xl">🗂️</span>
              <div>
                <div class="font-bold">Pinia</div>
                <div class="text-sm text-gray-500">Estado global</div>
              </div>
            </div>
            <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <span class="text-2xl">🌐</span>
              <div>
                <div class="font-bold">PokéAPI</div>
                <div class="text-sm text-gray-500">Dados em tempo real</div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl shadow-card border border-pokemon-border p-8">
          <h2 class="text-2xl font-bold text-pokemon-text mb-4">👨‍💻 Autor</h2>
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 bg-pokemon-blue rounded-full flex items-center justify-center text-2xl text-white font-bold">
              MF
            </div>
            <div>
              <div class="font-bold text-lg">Matheus Florindo de Deus</div>
              <div class="text-gray-600">Desenvolvedor em formação | DIO | Full Stack</div>
              <div class="flex gap-3 mt-2">
                <a href="https://github.com/matheusflorindo32" target="_blank" class="text-pokemon-blue hover:underline text-sm">GitHub</a>
                <a href="https://linkedin.com/in/matheus-florindo-de-deus-b953b017a" target="_blank" class="text-pokemon-blue hover:underline text-sm">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
