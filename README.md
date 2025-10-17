# 🚀 Portfólio/Blog - Fernanda Mascheti

Este projeto é uma landing page e blog desenvolvidos com o Next.js App Router, TypeScript e Tailwind CSS, seguindo o design da Fernanda Mascheti e consumindo uma API externa para o conteúdo das postagens.

---

## 🛠️ Tecnologias Utilizadas

* **Framework:** Next.js 15 (App Router)
* **Linguagem:** TypeScript
* **Estilização:** Tailwind CSS 4
* **API Externa:** `https://nextjs-alura-teste.vercel.app/`

---

## ⚙️ Configuração Local

Siga estas etapas para clonar e rodar o projeto em sua máquina local.

---

### Pré-requisitos

Certifique-se de ter o Node.js (versão 18+ recomendada) e o npm (ou Yarn/pnpm) instalados.

### 1. Clonar o Repositório

```bash
git clone git@github.com:RobsonMT/Code-Challenge-Alura.git
cd Code-Challenge-Alura
```

### 2. Instalar Dependencias

```bash
npm install
# ou
yarn install
```

### 3. Configurar Variáveis de Ambiente

O projeto depende da URL da API para buscar as postagens. Você deve criar um arquivo de variáveis de ambiente na raiz do projeto.

1. Crie um novo arquivo chamado .env.local na pasta raiz do seu projeto.
2. Adicione a seguinte variável com a URL da API:

```bash
# .env.local
NEXT_PUBLIC_API_BASE_URL=https://nextjs-alura-teste.vercel.app
```
⚠️ Importante: O Next.js só carrega variáveis de ambiente quando o servidor de desenvolvimento é iniciado. Se você adicionar ou modificar este arquivo, você deve reiniciar o servidor.

### 4. Iniciar o Servidor de Desenvolvimento

Execute o comando para iniciar o Next.js em modo de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
```
