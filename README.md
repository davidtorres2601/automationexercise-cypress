# Prueba Técnica QA Automation - Automation Exercise

## Descripción

Proyecto de automatización de pruebas del flujo de autenticación (Login) para la aplicación Automation Exercise, desarrollado con Cypress, JavaScript, Cucumber y el patrón de diseño Page Object Model (POM).

**Aplicación bajo prueba:** https://www.automationexercise.com/

## Tecnologías

- JavaScript
- Cypress
- Cucumber (Gherkin)
- Page Object Model (POM)

## Estructura del proyecto

```text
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

## Ejecución

Abrir Cypress:

```bash
npm run cy:open
```

Ejecutar en modo headless:

```bash
npm run cy:run
```

## Patrón de diseño

Se utilizó **Page Object Model (POM)** para separar los localizadores y la lógica de las páginas de los casos de prueba, facilitando el mantenimiento y la reutilización del código.

## Resultado

Todos los escenarios automatizados fueron ejecutados satisfactoriamente utilizando Cypress y Cucumber.

## Autor

**David Francys Torres Susanibar**