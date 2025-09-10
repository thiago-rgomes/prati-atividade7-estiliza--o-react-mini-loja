
# 🛍️ Mini Loja com React + CSS-Modules

Este projeto é uma **interface simples de loja online** desenvolvida em **React (JavaScript)** com **CSS Modules** para estilização.  
Ele contém uma **navbar fixa**, uma **listagem de produtos** com cards, um **modo claro/escuro (dark mode)**, e um **carrinho com badge** que incrementa ao adicionar itens.  

---

## 🚀 Funcionalidades

- 🌗 **Tema claro/escuro** com persistência no `localStorage`
- 🛒 **Carrinho com badge** para exibir a quantidade de itens adicionados
- 🖼️ **Cards de produtos** com imagem, preço, avaliação e tag
- 📱 **Layout responsivo** (grid de produtos adaptável)
- 💨 **Skeleton loader** enquanto os cards carregam
- 🎨 **CSS-Modules**: Estilização utilizando CSS-Modules 

---

## 🛠️ Tecnologias Utilizadas

- [React](https://react.dev/)  
- JavaScript (ES6+)  

---

## 📂 Estrutura de Arquivos
```
src/
 ├─ components/
 │   ├─ Navbar.jsx         
 │   ├─ Navbar.module.css         
 │   ├─ Button.jsx         
 │   ├─ Button.module.css         
 │   ├─ ProductCard.jsx    
 │   ├─ ProductCard.module.css    
 │   ├─ Skeleton.jsx       
 │   └─ Skeleton.module.css       
 ├─ data/
 │   └─ products.js        
 └─ App.jsx
 ├─ index.css 
 └─ main.jsx                
```

---

## ▶️ Como Rodar o Projeto

```bash
# Clone o repositório
git clone https://github.com/thiago-rgomes/prati-atividade7-estilização-react-mini-loja

# Acesse a pasta
cd 02-css-modules

# Instale as dependências
npm install

# Rode o projeto
npm start
```