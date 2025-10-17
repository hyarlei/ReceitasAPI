<template>
  <div class="home">
    <h1>Bem-vindo ao ReceitasAPI</h1>
    <p>Explore nossas deliciosas receitas!</p>

    <div class="receitas-lista">
      <div v-for="receita in receitas" :key="receita.id" class="receita-card">
        <img :src="'http://localhost:3000' + receita.foto" :alt="receita.titulo" class="receita-imagem" />
        <h2>{{ receita.titulo }}</h2>
        <p>{{ receita.introducao }}</p>
        <router-link :to="`/receitas/${receita.id}`" class="btn btn-primary">Ver Detalhes</router-link>
      </div>
    </div>

    <div class="paginacao">
      <button @click="carregarPaginaAnterior" :disabled="pagina <= 1">
        Anterior
      </button>
      <span>Página {{ pagina }} de {{ totalPaginas }}</span>
      <button @click="carregarProximaPagina" :disabled="pagina >= totalPaginas">
        Próxima
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "HomeView",
  data() {
    return {
      receitas: [],
      pagina: 1,
      limitePorPagina: 10,
      total: 0,
    };
  },
  computed: {
    totalPaginas() {
      return Math.ceil(this.total / this.limitePorPagina);
    },
  },
  created() {
    this.carregarReceitas();
  },
  methods: {
    async carregarReceitas() {
      try {
        const response = await fetch(
          `http://localhost:3000/receitas?_page=${this.pagina}&_per_page=${this.limitePorPagina}`
        );
        const data = await response.json();

        // json-server retorna os dados em formato diferente dependendo da versão
        if (data.data) {
          // Nova versão do json-server (1.x)
          this.receitas = data.data;
          this.total = data.items || data.data.length;
        } else {
          // Versão antiga ou resposta direta
          this.receitas = data;
          // Tenta pegar o total do header X-Total-Count
          const totalCount = response.headers.get('X-Total-Count');
          if (totalCount) {
            this.total = parseInt(totalCount);
          } else {
            // Se não houver header, busca todas as receitas para contar
            await this.buscarTotaldeReceitas();
          }
        }
      } catch (error) {
        console.error("Erro ao carregar as receitas:", error);
      }
    },
    carregarPaginaAnterior() {
      if (this.pagina > 1) {
        this.pagina--;
        this.carregarReceitas();
      }
    },
    carregarProximaPagina() {
      if (this.pagina < this.totalPaginas) {
        this.pagina++;
        this.carregarReceitas();
      }
    },
    async buscarTotaldeReceitas() {
      try {
        const response = await fetch("http://localhost:3000/receitas");
        const todasReceitas = await response.json();
        this.total = Array.isArray(todasReceitas) ? todasReceitas.length : todasReceitas.items || 0;
      } catch (error) {
        console.error("Erro ao buscar o total de receitas:", error);
      }
    },
  }, // <-- Objeto de métodos termina aqui
};
</script>

<style scoped>
.home {
  text-align: center;
  margin-top: 30px;
  padding: 0 20px;
}

.receitas-lista {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin: 30px 0;
}

.receita-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.receita-card:hover {
  transform: translateY(-5px);
}

.receita-imagem {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 6px;
}

.btn {
  display: inline-block;
  background-color: #42b983;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  text-decoration: none;
  margin-top: 10px;
  transition: background-color 0.3s;
}

.btn:hover {
  background-color: #369a6e;
}

.paginacao {
  margin: 30px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
}

.paginacao button {
  padding: 8px 16px;
  border: none;
  background-color: #42b983;
  color: white;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.paginacao button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.paginacao button:hover:not(:disabled) {
  background-color: #369a6e;
}
</style>
