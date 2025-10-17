<template>
  <div class="adicionar-receita">
    <h1>Adicionar Nova Receita</h1>
    
    <form @submit.prevent="submeterFormulario">
      <div class="form-grupo">
        <label for="titulo">Título:</label>
        <input type="text" id="titulo" v-model="novaReceita.titulo" required>
      </div>

      <div class="form-grupo">
        <label for="foto">Caminho da Foto (ex: /images/minha-foto.jpg):</label>
        <input type="text" id="foto" v-model="novaReceita.foto" required>
        <small>A imagem deve estar na pasta `receitasAPI/public/images/` e o caminho deve começar com /images/</small>
      </div>

      <div class="form-grupo">
        <label for="introducao">Introdução (texto do card):</label>
        <textarea id="introducao" v-model="novaReceita.introducao" required></textarea>
      </div>
      
      <div class="form-grupo">
        <label for="ingredientes">Ingredientes:</label>
        <textarea id="ingredientes" v-model="novaReceita.ingredientes" rows="5" required></textarea>
      </div>

      <div class="form-grupo">
        <label for="preparo">Modo de Preparo:</label>
        <textarea id="preparo" v-model="novaReceita.preparo" rows="8" required></textarea>
      </div>

      <button type="submit" class="btn">Adicionar Receita</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'AdicionarReceitaView',
  data() {
    return {
      novaReceita: {
        titulo: '',
        foto: '/images/exemplo.jpg',
        introducao: '',
        ingredientes: '',
        preparo: '',
      }
    };
  },
  methods: {
    async submeterFormulario() {
      console.log('Dados do formulário:', this.novaReceita);
      
      try {
        // Primeiro, buscar o ID mais alto para atribuir o próximo ID
        const listResponse = await fetch('http://localhost:3000/receitas');
        const receitas = await listResponse.json();
        const ultimoId = receitas.length > 0 ? Math.max(...receitas.map(r => parseInt(r.id) || 0)) : 0;
        const novoId = (ultimoId + 1).toString();
        
        // Formatação para ingredientes e preparo (separa por linha)
        const payload = {
          id: novoId,
          titulo: this.novaReceita.titulo,
          foto: this.novaReceita.foto,
          introducao: this.novaReceita.introducao,
          ingredientes: this.novaReceita.ingredientes.split('\n').filter(item => item.trim() !== ''),
          preparo: this.novaReceita.preparo.split('\n').filter(item => item.trim() !== '')
        };
        
        console.log('Payload a ser enviado:', payload);

        console.log('Enviando dados para:', 'http://localhost:3000/receitas');
        const response = await fetch('http://localhost:3000/receitas', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
        
        console.log('Status da resposta:', response.status);
        const responseData = await response.json().catch(e => null);
        console.log('Dados da resposta:', responseData);

        if (!response.ok) {
          throw new Error(`Falha ao criar a receita: ${response.status} ${response.statusText}`);
        }

        alert('Receita adicionada com sucesso!');
        // Redireciona o usuário para a página inicial
        this.$router.push('/');

      } catch (error) {
        console.error('Erro ao adicionar receita:', error);
        alert('Ocorreu um erro: ' + error.message);
      }
    }
  }
};
</script>

<style scoped>
.adicionar-receita {
  max-width: 600px;
  margin: 30px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.form-grupo {
  margin-bottom: 20px;
}
.form-grupo label {
  display: block;
  margin-bottom: 5px;
}
.form-grupo input,
.form-grupo textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.btn {
  background-color: #42b983;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}
.btn:hover {
  background-color: #369a6e;
}
</style>