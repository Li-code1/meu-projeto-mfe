# 🍔 FoodApp - Micro-Frontends Delivery

Este projeto é uma plataforma de delivery modular construída com **React** e **Webpack Module Federation**. A aplicação demonstra como separar funcionalidades em micro-serviços de interface que se comunicam de forma desacoplada.

## 🏗️ Arquitetura do Projeto

A solução é composta por três módulos independentes:

1. **Container (Host - Porta 3000):** O orquestrador que consome os componentes remotos e gerencia o layout principal.
2. **Micro Cardápio (Remote - Porta 3001):** Lista os produtos com nome, descrição e ação de compra.
3. **Micro Pedido (Remote - Porta 3002):** Gerencia o carrinho de compras, permitindo visualizar detalhes e excluir itens.

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos

* **Node.js** (v18 ou superior recomendado)
* **npm** instalado

### Passo a Passo

Abra três terminais diferentes e execute os comandos abaixo na ordem sugerida:

#### 1. Micro Cardápio

```bash
cd micro-cardapio
npm install
npm start

```

#### 2. Micro Pedido

```bash
cd micro-pedido
npm install
npm start

```

#### 3. Container (O sistema completo)

```bash
cd container
npm install
npm start

```

> **Acesso:** Abra `http://localhost:3000` no seu navegador.

---

## 🌐 Endereços e Portas

| Módulo | Porta | URL de Acesso | Responsabilidade |
| --- | --- | --- | --- |
| **Container** | `3000` | `http://localhost:3000` | Integração e Layout |
| **Cardápio** | `3001` | `http://localhost:3001` | Exibição de Produtos |
| **Pedido** | `3002` | `http://localhost:3002` | Carrinho e Exclusão |

---

## 🔌 Comunicação entre Micros

A aplicação utiliza duas formas de comunicação técnica:

### 1. Module Federation (UI)

O Webpack compartilha o código em tempo de execução. O **Container** carrega dinamicamente o `remoteEntry.js` de cada micro-serviço.

### 2. Custom Events (Dados)

A comunicação de dados é feita via **Event Bus** nativo do navegador para manter o desacoplamento total:

* **Evento:** `ADICIONAR_ITEM`
* **Fluxo:** O Cardápio dispara o evento via `globalThis.dispatchEvent`. O Pedido escuta via `globalThis.addEventListener` e atualiza seu estado interno.

---

## 🛠️ Scripts Disponíveis

Em qualquer uma das pastas, você pode usar:

* `npm start`: Inicia o servidor de desenvolvimento.
* `npm run build`: Prepara o código para produção.
* `npm install`: Baixa as dependências.

---

## 📝 Notas de Configuração

* **CORS:** Os micros estão configurados com headers de `Access-Control-Allow-Origin: *` para permitir a comunicação entre portas.
* **Singleton React:** As configurações de `shared` no Webpack garantem que apenas uma instância do React seja carregada, evitando conflitos de versão e performance.

---

### ✅ Checklist de Teste

1. Adicione um prato no Cardápio (Porta 3001 consumida pela 3000).
2. Verifique se o nome e a **descrição** aparecem no Pedido.
3. Clique no botão **X** no Pedido para remover o item da lista.

---
