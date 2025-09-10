# 🛍️ E-commerce UI — 4 versões

Este repositório contém **quatro implementações diferentes da mesma interface** (Navbar + Grid de Produtos + Cart + Dark Mode), cada uma utilizando uma abordagem de estilização em React:

1. **CSS Global** → `01-css-global/`  
2. **CSS Modules** → `02-css-modules/`  
3. **Tailwind CSS** → `03-tailwind/`  
4. **styled-components** → `04-styled-components/`

---

## 🚀 Tecnologias
- [React 18+](https://react.dev/)  
- [Vite](https://vitejs.dev/) como bundler  
- Estilização variando por pasta:
  - CSS Global  
  - CSS Modules  
  - Tailwind CSS  
  - styled-components  

---

## 📂 Estrutura do Repositório

```
Mini Loja/
│
├── 01-css-global/          # Versão com CSS global
├── 02-css-modules/         # Versão com CSS Modules
├── 03-tailwind/            # Versão com Tailwind CSS
├── 04-styled-components/   # Versão com styled-components
└── README.md               # Este arquivo
```

---

## ▶️ Como executar uma versão

1. **Clone o projeto**  
   ```bash
  git clone https://github.com/thiago-rgomes/prati-atividade7-estilização-react-mini-loja
   ```

2. **Acesse a pasta da versão**  
   ```bash
   cd 01-css-global
   # ou
   cd 02-css-modules
   # ou
   cd 03-tailwind
   # ou
   cd 04-styled-components
   ```

3. **Instale as dependências**  
   ```bash
   npm install
   ```

4. **Execute o servidor de desenvolvimento**  
   ```bash
   npm run dev
   ```

5. Acesse no navegador:  
   ```
   http://localhost:5173/
   ```

---

## 🌓 Funcionalidades comuns

- Navbar fixa com:
  - Logo
  - Toggle de tema (claro/escuro, com persistência no `localStorage`)
  - Badge do carrinho  

- Grid de produtos responsivo:
  - ≤480px → 1 coluna  
  - 481–768px → 2 colunas  
  - 769–1024px → 3 colunas  
  - ≥1025px → 4 colunas  

- Cards de produto:
  - Imagem 1:1 com `lazy loading`
  - Título com truncamento (2 linhas + ellipsis)
  - Preço
  - Rating (★)
  - Tag (“Novo”/“Promo”)
  - Botão “Adicionar” com variantes (`solid` | `outline` | `ghost`)

- Interações:
  - Hover com sombra
  - Focus visível
  - Estados `disabled` e `loading` (com `Skeleton`)
  - Dark mode aplicado a cores/sombras/bordas  

- Acessibilidade:
  - Navegação por teclado
  - `aria-*` quando aplicável
  - Contraste ≥ 4.5:1  

- Animações:
  - Transições de **150–250ms** em `transform` e `opacity`  

---

💡 Cada versão mostra a **mesma interface**, mas estilizada de forma diferente para comparação de técnicas.
