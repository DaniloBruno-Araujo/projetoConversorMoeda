# 💴 Conversor de Moedas Daikokuten

Uma landing page interativa de conversão de moedas estrangeiras (Dólar, Euro, Libra e Iene) para Real brasileiro (BRL) em tempo real, inspirada no folclore japonês e com design moderno baseado no estilo **Neobrutalismo**.

---

## ⛩️ Sobre a Temática e Design

### A Divindade Daikokuten
O projeto é tematizado em torno de **Daikokuten (大黒天)**, um dos Sete Deuses da Sorte (Shichifukujin) no folclore e mitologia japonesa. Ele é amplamente venerado como a divindade da riqueza, do comércio, da agricultura e da prosperidade. A associação de Daikokuten a este projeto traz uma atmosfera mística e divertida ao ato cotidiano de checar e converter cotações financeiras, sob a "bênção" da divindade da fortuna.

### Estilo Visual: Neobrutalismo
O design da página afasta-se do minimalismo suave comum na web atual para abraçar o **Neobrutalismo (Neo-brutalist)**. Suas características marcantes incluem:
- **Bordas grossas e pretas** (`border: solid 3px black`) bem definidas em todos os blocos estruturais.
- **Sombras rígidas e deslocadas** (`box-shadow: 4px 4px 0px black`) sem desfoque (blur), criando um aspecto tridimensional estático marcante.
- **Tipografia e Textos Bilingues**: Combinação de fontes estilizadas com legendas simultâneas em japonês e português (ex: `値 / Valor` e `通貨 / Moeda`), reforçando a imersão cultural do projeto.

---

## 🚀 Funcionalidades

- **Cotações em Tempo Real**: Consome dados atualizados diretamente da API pública **AwesomeAPI**.
- **Conversão Instantânea**: Permite converter valores de Iene (JPY), Dólar (USD), Euro (EUR) e Libra Esterlina (GBP) diretamente para Real (BRL).
- **Formatação Monetária**: Utiliza formatação local adequada para o Real brasileiro (`R$`) com suporte nativo a internacionalização (`toLocaleString`).
- **Design Responsivo**: Adaptável para diferentes tamanhos de tela.
- **Efeitos de Interação**: Micro-animações suaves de clique e hover nos botões e elementos interativos.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica da página.
- **CSS3**: Estilização neobrutalista, uso de CSS Nesting nativo e variáveis.
- **JavaScript (ES6+)**: Manipulação assíncrona do DOM, consumo de API externa com Fetch API e formatação de dados.
- **API Externa**: [AwesomeAPI - API de Cotações de Moedas](https://docs.awesomeapi.com.br/) para obter taxas de câmbio em tempo real.

---

## 💻 Como Executar o Projeto

Como o projeto foi desenvolvido com tecnologias nativas da web (Vanilla JavaScript), não é necessária nenhuma etapa de build ou instalação complexa.

1. Clone este repositório:
   ```bash
   git clone https://github.com/seu-usuario/nome-do-repositorio.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd nome-do-repositorio
   ```
3. Abra o arquivo `index.html` em seu navegador de preferência, ou utilize a extensão **Live Server** no VS Code para rodar localmente.

---

## 📝 Licença

Este projeto é de uso educacional acadêmico desenvolvido para a faculdade. Sinta-se livre para usar, clonar e estudar a partir deste código.
