# Prueba Técnica QA Automation - Automation Exercise

## Descripción

Proyecto de automatización de pruebas para el flujo de Login utilizando Cypress, JavaScript, Cucumber y el patrón de diseño Page Object Model (POM).

## Tecnologías

- JavaScript
- Cypress
- Cucumber (Gherkin)
- Page Object Model (POM)

## Estructura del proyecto

```
cypress
│
├── e2e
│   └── login
│       └── login.feature
│
├── fixtures
│   └── users.json
│
├── pages
│   ├── BasePage.js
│   ├── HomePage.js
│   └── LoginPage.js
│
├── step_definitions
│   └── loginSteps.js
│
└── support
```

## Escenarios automatizados

- Login exitoso
- Login inválido
- Login con email vacío
- Login con contraseña vacía
- Login sin credenciales
- Logout exitoso

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/davidtorres2601/automationexercise-cypress.git
```

Instalar dependencias:

```bash
npm install
```

## Ejecutar las pruebas

Abrir Cypress:

```bash
npm run cy:open
```

Ejecutar en modo headless:

```bash
npm run cy:run
```

## Patrón utilizado

Se utilizó **Page Object Model (POM)** para separar la lógica de las páginas de los casos de prueba y facilitar el mantenimiento del proyecto.

## Autor

David Francys Torres Susanibar