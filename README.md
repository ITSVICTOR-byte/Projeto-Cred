# 🏦 CredFácil - Banco Digital White Label

![Project Status](https://img.shields.io/badge/status-em_desenvolvimento-orange)
![License](https://img.shields.io/badge/license-MIT-blue)

Uma aplicação completa de **Banco Digital** desenvolvida com tecnologias web modernas e convertida para mobile nativo. O projeto simula as principais funcionalidades de uma fintech, incluindo transações Pix, empréstimos, gestão de saldo e sistema de Score.

---

## 📱 Funcionalidades

### 🔐 Autenticação & Segurança
* **Login & Cadastro:** Fluxo de registro em 3 etapas com validação de dados.
* **Busca de CEP:** Integração com ViaCEP para preenchimento automático de endereço.
* **Recuperação de Senha:** Sistema de reset via e-mail.
* **Proteção de Rotas:** Apenas usuários logados acessam o dashboard.

### 💸 Transações Financeiras (Pix)
* **Área Pix Completa:** Enviar e Receber (QR Code e Copia e Cola).
* **Gerenciamento de Chaves:** Cadastro de chaves aleatórias e personalizadas.
* **Comprovantes:** Geração e compartilhamento nativo de comprovantes (PDF/Imagem).

### 💳 Empréstimos & Crédito
* **Simulação de Empréstimo:** Calculadora de parcelas com juros configuráveis.
* **Histórico de Contratos:** Acompanhamento de empréstimos ativos e quitados.
* **Score de Crédito:** Sistema dinâmico que pontua baseado no saldo e pagamentos.

### 📊 Dashboard & Utilitários
* **Extrato:** Histórico detalhado de entradas e saídas.
* **Modais Personalizados:** UI/UX aprimorada com feedbacks visuais (Sucesso/Erro).
* **Modo Escuro/Claro:** Design responsivo e moderno.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando as melhores práticas do mercado:

* **Frontend:** [React.js](https://reactjs.org/) (Vite)
* **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
* **Ícones:** [Lucide React](https://lucide.dev/)
* **Backend & Database:** [Firebase](https://firebase.google.com/) (Firestore & Auth)
* **Mobile Engine:** [Capacitor.js](https://capacitorjs.com/) (Para gerar o APK Android)
* **API Externa:** [ViaCEP](https://viacep.com.br/)

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos
Certifique-se de ter instalado:
* [Node.js](https://nodejs.org/) (Versão 16 ou superior)
* [Java JDK 17](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html) (Obrigatório para o build Android)
* [Android Studio](https://developer.android.com/studio) (Para emulação e drivers)

### 1. Clonar e Instalar
```bash
# Clone este repositório
git clone [https://github.com/seu-usuario/credfacil.git](https://github.com/seu-usuario/credfacil.git)

# Entre na pasta
cd credfacil


Crie um arquivo src/Firebase.js com as suas credenciais:
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_DOMINIO.firebaseapp.com",
  projectId: "SEU_PROJECT_ID",
  // ...
};


Para rodar no navegador:
npm run dev


Gerar o APK (Android)

1.npm run build
2.npx cap sync
3.cd android
./gradlew assembleDebug
ou
npx cap open android

APK será gerado no caminho:android/app/build/outputs/apk/debug/app-debug.apk

Estrutura
/src
  ├── /components    # Botões, Inputs, Modais e Cards reutilizáveis
  ├── /screens       # Telas do App (Login, Dashboard, Pix, etc.)
  ├── /assets        # Imagens e Logotipos
  ├── App.jsx        # Gerenciador de Rotas Principal
  └── Firebase.js    # Configuração e Funções de Banco de Dados
/android             # Projeto Nativo Android (Gerado pelo Capacitor)

🤝 Contribuição
Contribuições são bem-vindas! Se você tiver uma ideia para melhorar o app:

Faça um Fork do projeto.

Crie uma Branch para sua Feature (git checkout -b feature/NovaFeature).

Faça o Commit (git commit -m 'Add some NovaFeature').

Faça o Push (git push origin feature/NovaFeature).

Abra um Pull Request.



Desenvolvido por Victor Oliveira Santana de Andrade 🚀

### Como usar:
1.  Crie um arquivo chamado **`README.md`** na raiz do seu projeto (fora da pasta `src`).
2.  Cole esse código dentro.
3.  Substitua onde diz `[Seu Nome]` e `https://github.com/seu-usuario...` pelos seus dados reais.

Isso vai dar uma cara muito profissional para o seu portfólio!





# Instale as dependências
npm install
