# Estoque rapido (Front)

**Nome:** Bruno Carvalho

**Data de finalização:** 21/12/2026

**Acesso:** [Clique aqui](https://estoque-rapido-front.vercel.app/)

**Sobre:** Este projeto aborda a amenização de 2 problemas centrais, sendo eles ``Desvalorização do trabalho`` e ``Desperdício de pereciveis``.

 O projeto se consiste em um estoque digital simples e inteligente, trazendo as informações na palma da sua mão, a seguir estará a documentação relacionada ao desenvolvimento da interface do ``Estoque Rápido`` 

 # Tecnologias
 - React
 - Tailwind
 - Html
 - React-Router-Dom
 - Lucide-React
 
 # Fluxo do projeto

 ## 1. Tela de Operação
 Aqui é o núcleo do projeto, pois permite usar a camera do aparelho como ferramenta do trabalho, podendo ``cadastar`` produtos  ``adicionar/remover`` do estoque com formulários simples e pensados na praticidade

 ela permite detectar códigos de barra automaticamente ou digitar o código manualmente

 ![Operar](./dist/screenshots/Operar.jpg)


 ## 2. Tela de Metricas
 Tela resposável por gerar insights, referente ao dados acumulados no estoque, ele conta com as seguintes informações

- **Semaforo de validade:** ilustra e separa lotes em relação à data de vencimento

- **Total:** Conta todos os Produtos presentes no estoque

- **Estoque baixo:** Agrupa todos os tipos de produto que estão com estão com a quantidade a baixo do estoque minimo (5 unidade)

- **Histórico mensal:** Inicialmente mostra quantas unidades gerais entraram/sairam, mas expande um histórico completo de cada movimentação de lote ao longo do mês

 ![Dash](./dist/screenshots/dash.jpg)

 ## 3. Tela de Catalogo

Esta tela permite você explorar a própria variedade de produtos que o usuário ira criar, além de permitir um atalho de gerenciar os lotes


 ![Consulta](./dist/screenshots/Consulta.jpg)


# Conclusão

Este projeto foi desafiador, porém teve êxito seu propósito central, ele está 100% integrado ao repositório de [Back end](https://github.com/BrunoC30/estoque_rapido_back)