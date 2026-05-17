<div align="center">

<img src="images/logo.png" alt="Garage Underground" width="180">

# GARAGE UNDERGROUND

### Locadora de Veículos Modificados

**Alugue carros populares brasileiros tunados por diária.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

[**Ver Site**](https://garageunderground-hzavspmf.devinapps.com) · [**Wireframes**](docs/Wireframes_GarageUnderground.pdf) · [**Documentação**](docs/Garage_Underground_Documentacao_ABNT.docx)

</div>

---

## Sobre o Projeto

Site de locadora focado em **carros populares brasileiros tunados** — Gol, Uno, Monza, Saveiro, Fusca e outros ícones do tuning nacional. O usuário pode navegar pela frota, simular valores de aluguel, fazer cadastro e realizar reservas online.

Desenvolvido com **HTML, CSS e JavaScript puro**, sem frameworks.

---

## Páginas

| Página | Descrição |
|--------|-----------|
| **Home** | Vídeo hero, cards da frota com filtro por categoria, depoimentos |
| **Sobre** | Quem somos, equipe, missão, visão e valores |
| **Veículos** | Catálogo completo dos 10 veículos com preço e detalhes |
| **Detalhes** | Ficha técnica, modificações, preço e botão de reserva (11 páginas) |
| **Cadastro** | Formulário com verificação de idade (18+) |
| **Reserva** | Seleção de veículo, datas e cálculo automático do total |
| **Simulador** | Cálculo de aluguel com desconto por período |
| **Contato** | Telefone, e-mail, endereço e formulário de contato |

**Total: 18 páginas HTML**

---

## Funcionalidades JavaScript

| Função | O que faz |
|--------|-----------|
| `toggleMenu()` | Menu hambúrguer responsivo |
| `calcularIdade()` | Verifica se o usuário tem 18+ anos |
| `filterCards()` | Filtra veículos por Turbo, Clássico ou Convencional |
| `cadastrar()` | Valida cadastro com verificação de idade |
| `selectCar()` | Seleciona veículo na reserva e atualiza resumo |
| `calcularReserva()` | Calcula total da reserva (diária × dias) |
| `enviarReserva()` | Valida datas e confirma reserva |
| `calcularSimulador()` | Simula aluguel com desconto automático |

**Descontos:** 8% (7+ dias) · 12% (14+ dias) · 20% (30+ dias)

---

## Tipos de CSS

| Tipo | Páginas |
|------|---------|
| **Inline** `style=""` | Sobre, Contato |
| **Embutido** `<style>` | Cadastro, Reserva |
| **Externo** `style.css` | 14 páginas |

---

## Estrutura

```
GarageUnderground/
├── css/style.css          → Estilos externos (939 linhas)
├── js/script.js           → JavaScript (321 linhas)
├── images/                → 23 imagens + 1 vídeo
├── docs/                  → Documentação ABNT + Wireframes
├── index.html             → Home
├── sobre.html             → Sobre
├── veiculos.html          → Veículos
├── cadastro.html          → Cadastro
├── reserva.html           → Reserva
├── simulador.html         → Simulador
├── contato.html           → Contato
└── detalhes-*.html        → 11 páginas de detalhes
```

---

## Frota

| Veículo | Categoria | Diária |
|---------|-----------|--------|
| VW Gol Quadrado Turbo | Turbo | R$ 800 |
| Fiat Uno Mille Turbo | Turbo | R$ 1.500 |
| Chevrolet Monza Widebody | Turbo | R$ 1.450 |
| VW Saveiro Rebaixada | Turbo | R$ 1.800 |
| VW UP TSI Turbo Widebody | Turbo | R$ 900 |
| VW Fusca 1300 Clássico | Clássico | R$ 650 |
| VW Brasília Clássica | Clássico | R$ 550 |
| Honda Civic G10 | Convencional | R$ 850 |
| Chevrolet Astra 2011 | Convencional | R$ 750 |
| Toyota Corolla 2020 | Convencional | R$ 1.100 |

---

## Autora

**Janaina Figueiredo da Silva**
Técnico em Informática — UC15
Senac Osasco · 2026
Professor: Rafael Farias da Silva

---

<div align="center">

**Garage Underground** — Cultura Tuning desde 2005.

</div>
