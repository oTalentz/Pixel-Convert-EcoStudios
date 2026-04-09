<div align="center">
  <img src="https://via.placeholder.com/150?text=Pixel-Bench" alt="Logo do Pixel-Bench" width="150" height="150">
  
  # Pixel-Bench: Redimensionador de Texturas e Pixel Art

  **A ferramenta web definitiva para redimensionar qualquer imagem para resoluções clássicas de jogos, mantendo a nitidez perfeita dos pixels.**
  
  [![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
</div>

<br />

Bem-vindo ao **Pixel-Bench**! Esta é uma plataforma web leve e rápida, projetada especificamente para desenvolvedores de jogos, criadores de mods (como Minecraft Resource Packs) e artistas de pixel art. Ela pega qualquer imagem (independente do seu tamanho original) e a redimensiona para formatos de grade estritos: **16x16, 32x32, 64x64 ou 128x128**.

Diferente de redimensionadores comuns que deixam a imagem "borrada" ao encolher, o Pixel-Bench utiliza o algoritmo de interpolação **Nearest-Neighbor (Vizinho Mais Próximo)** para garantir bordas duras e aquela estética autêntica de pixel art / retro.

---

## 📑 Índice
- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades Principais](#funcionalidades-principais)
- [Arquitetura e Tecnologias](#arquitetura-e-tecnologias)
- [Como Funciona a Mágica?](#como-funciona-a-mágica)
- [Instalação e Execução Local](#instalação-e-execução-local)
- [Contribuição](#contribuição)
- [Licença](#licença)

---

## 🚀 Sobre o Projeto
Muitas vezes, artistas e desenvolvedores precisam converter fotos, desenhos ou texturas em alta resolução (ex: 1024x1024) para usarem como blocos ou itens em jogos com estética retro. Ferramentas comuns aplicam filtros (como *Bilinear* ou *Bicubic*) que tentam "suavizar" a imagem, resultando em uma textura embaçada e inutilizável.

O **Pixel-Bench** foi criado para resolver exatamente isso. Você faz o upload, escolhe a resolução alvo, e nós entregamos um arquivo `.png` perfeitamente pixelizado.

## ✨ Funcionalidades Principais
- **Upload Universal:** Aceita imagens em qualquer resolução e proporção (`.png`, `.jpg`, `.webp`).
- **Resoluções Padrão de Games:** Opções instantâneas para exportar em `16x16`, `32x32`, `64x64` e `128x128`.
- **Preservação de Nitidez:** Uso exclusivo de interpolação Nearest-Neighbor para garantir que não haja "blur" (desfoque) na redução.
- **Processamento no Cliente (Opcional):** Todo o redimensionamento pode ser feito usando a API do HTML5 Canvas, garantindo zero latência e total privacidade (a imagem não precisa ir para nenhum servidor).
- **Download em Lote:** Capacidade de subir várias texturas de uma vez e baixar um `.zip` com todas redimensionadas.

---

## 🏗️ Arquitetura e Tecnologias

O projeto foca em simplicidade e velocidade:

- **Frontend:** [Next.js](https://nextjs.org/) (React) para uma interface rápida e responsiva.
- **Estilização:** [TailwindCSS](https://tailwindcss.com/) para um design moderno e minimalista.
- **Motor de Imagem:** `HTML5 Canvas API` no navegador (para máxima velocidade) ou `Pillow` no Python (caso seja necessária uma API de retaguarda para integrações via script).

```text
pixel-bench/
├── src/
│   ├── components/   # Componentes da UI (Dropzone, ImagePreview)
│   ├── utils/        # Lógica de redimensionamento (canvas Nearest-Neighbor)
│   └── pages/        # Rotas principais da aplicação
├── public/           # Assets estáticos
├── package.json      # Dependências do Node
└── README.md
```

---

## 🔬 Como Funciona a Mágica?

O segredo do Pixel-Bench está em **como** encolhemos a imagem.

Quando você reduz uma imagem de `1024x1024` para `16x16`:
1. O sistema divide a imagem original em um grid de 16x16.
2. Em vez de calcular uma "média" das cores dentro de cada quadrado (o que causaria o desfoque), o algoritmo **Nearest-Neighbor** simplesmente pega o pixel exatamente no centro daquele quadrado e descarta o resto.
3. O resultado é uma cor sólida e dura para aquele novo "super pixel", criando um visual retro limpo e definido.

---

## 🛠️ Instalação e Execução Local

Você pode rodar o Pixel-Bench na sua própria máquina facilmente:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/pixel-bench.git
   cd pixel-bench
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

4. Abra `http://localhost:3000` no seu navegador para ver o resultado.

---

## 🤝 Contribuição

Contribuições são muito bem-vindas! Se você tem ideias para novos recursos (como suportar exportação de spritesheets ou integração com paletas de cores específicas), siga estes passos:

1. Faça um *fork* do projeto.
2. Crie uma *branch* com sua feature (`git checkout -b feature/sua-feature`).
3. Faça o *commit* (`git commit -m 'feat: adiciona redimensionamento de spritesheet'`).
4. Faça o *push* para a branch (`git push origin feature/sua-feature`).
5. Abra um *Pull Request*.

---

## 📄 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.

---
<div align="center">
  Construído para simplificar a vida de criadores de jogos e artistas. 👾
</div>
