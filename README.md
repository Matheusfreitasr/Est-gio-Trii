# Desafio de Desenvolvimento - Trii

Solução desenvolvida para o teste técnico de estágio da Trii. O projeto replica o layout proposto implementando "Floating Labels", validação de formulário e design responsivo utilizando **HTML5, CSS3 e JavaScript (Vanilla)**.

## 🚀 Como Rodar o Projeto

Este é um projeto estático, portanto **não há necessidade de instalar dependências** (como Node.js, NPM ou PHP).

### Opção 1: Execução Direta (Mais Simples)
1. Extraia o arquivo `.zip` em uma pasta de sua preferência.
2. Localize o arquivo `index.html` na raiz da pasta.
3. Dê um **duplo clique** no arquivo ou clique com o botão direito e escolha "Abrir com" (Chrome, Edge, Firefox, etc).

### Opção 2: Via VS Code (Live Server)
Caso utilize o VS Code, recomendo o uso da extensão *Live Server* para simular um ambiente local real:
1. Abra a pasta do projeto no VS Code.
2. Clique com o botão direito no `index.html`.
3. Selecione **"Open with Live Server"**.

---

## 💎 Diferenciais da Solução

O código foi construído com mentalidade de "Engenharia de Software", focando não apenas no visual, mas no que acontece "por baixo do capô".

### 1. Performance & Renderização
- **Animações via GPU:** A transição dos labels utiliza `transform: translateY/scale` em vez de `top/font-size`. Isso evita *reflows* de layout e garante animações a 60fps.
- **Engenharia de CSS:** Uso de variáveis (`:root`) para facilitar a manutenção do tema e consistência de cores.

### 2. Acessibilidade (A11y)
- **Leitores de Tela:** Implementação de atributos `aria-invalid` e `aria-describedby`, permitindo que usuários com deficiência visual saibam exatamente qual campo deu erro e qual a mensagem de correção.
- **Navegação:** Foco gerenciável via teclado (Tab Index lógico).

### 3. UX (Experiência do Usuário)
- **Feedback Otimista:** A validação de erro desaparece **imediatamente** (`input event`) assim que o usuário começa a corrigir o campo, sem puni-lo até o próximo envio.
- **Máscara de Input:** O campo de telefone formata automaticamente para `(DD) XXXXX-XXXX` enquanto o usuário digita.
- **Correção de Autofill:** Hack CSS para impedir que o preenchimento automático do Chrome (fundo amarelo/azul) quebre a estética branca do formulário.

## 📂 Estrutura de Arquivos

A organização segue o padrão de separação de responsabilidades:

/
├── css/
│   └── style.css   # Estilos, variáveis e animações
├── js/
│   └── script.js   # Lógica de validação, máscaras e eventos
├── index.html      # Estrutura semântica e acessível
└── README.md       # Documentação