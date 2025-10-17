<template>
  <div class="about">
    <h1>Sobre o ReceitasAPI</h1>
    <p>O ReceitasAPI é uma aplicação dedicada a compartilhar receitas deliciosas de todo o mundo. Nossa missão é facilitar o acesso a receitas variadas, ajudando você a cozinhar pratos incríveis em casa.</p>
    <h2>Nossa Equipe</h2>
    <ul>
      <li>Hyarlei Silva - Desenvolvedor Fullstack</li>
    </ul>
    <router-link to="/" class="btn btn-secondary">Voltar para Home</router-link>
  </div>
</template>

<script>
export default {
  name: "SobreView",
};
</script>

<style scoped>
.about {
  text-align: center;
  margin-top: 50px;
}
</style>
