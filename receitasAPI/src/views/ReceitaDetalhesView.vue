<template>
  <div class="recipe-details" v-if="receita">
    <h1>{{ receita.titulo }}</h1>
    <img :src="receita.foto" :alt="receita.titulo" class="recipe-image" />
    <p class="introducao">{{ receita.introducao }}</p>
    
    <h2>Ingredientes</h2>
    <ul class="ingredientes">
      <li v-for="(ingrediente, index) in receita.ingredientes" :key="index">
        {{ ingrediente }}
      </li>
    </ul>
    
    <h2>Modo de Preparo</h2>
    <ol class="preparo">
      <li v-for="(passo, index) in receita.preparo" :key="index">
        {{ passo }}
      </li>
    </ol>
    
    <router-link to="/" class="btn btn-secondary">Voltar às Receitas</router-link>
  </div>
  <div v-else class="loading">
    Carregando receita...
  </div>
</template>

<script>
export default {
  name: "ReceitaDetalhesView",
  data() {
    return {
      receita: null,
    };
  },
  created() {
    this.buscarReceita();
  },
  methods: {
    async buscarReceita() {
      try {
        const receitaId = this.$route.params.id;
        const response = await fetch(`http://localhost:3000/receitas/${receitaId}`);
        this.receita = await response.json();
      } catch (error) {
        console.error('Erro ao carregar a receita:', error);
      }
    },
  },
};
</script>

<style scoped>
.recipe-details {
  max-width: 800px;
  margin: 30px auto;
  padding: 20px;
  text-align: center;
}

.recipe-image {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  margin: 20px 0;
}

.introducao {
  font-size: 1.1rem;
  color: #555;
  line-height: 1.6;
  margin: 20px 0;
  text-align: justify;
}

.ingredientes {
  list-style-type: disc;
  text-align: left;
  max-width: 600px;
  margin: 20px auto;
  padding-left: 20px;
}

.ingredientes li {
  margin-bottom: 8px;
}

.preparo {
  text-align: left;
  max-width: 600px;
  margin: 20px auto;
  padding-left: 20px;
}

.preparo li {
  margin-bottom: 15px;
  line-height: 1.6;
}

.loading {
  text-align: center;
  margin-top: 100px;
  font-size: 1.2rem;
  color: #666;
}

.btn {
  display: inline-block;
  background-color: #42b983;
  color: white;
  padding: 10px 20px;
  border-radius: 4px;
  text-decoration: none;
  margin-top: 30px;
  transition: background-color 0.3s;
}

.btn:hover {
  background-color: #369a6e;
}
</style>