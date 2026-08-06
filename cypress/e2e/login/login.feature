Feature: Login

  Como usuario registrado
  Quiero iniciar sesión
  Para acceder a mi cuenta

  Background:
    Given el usuario se encuentra en la página Login

  Scenario: Login exitoso
    When ingresa credenciales válidas
    Then visualiza el mensaje "Logged in as"

  Scenario: Login inválido
    When ingresa credenciales inválidas
    Then visualiza el mensaje de error "Your email or password is incorrect!"

  Scenario: Login con email vacío
    When ingresa email vacío y contraseña válida
    Then permanece en la página Login

  Scenario: Login con contraseña vacía
    When ingresa email válido y contraseña vacía
    Then permanece en la página Login

  Scenario: Login sin credenciales
    When no ingresa credenciales
    Then permanece en la página Login

  Scenario: Logout exitoso
    Given el usuario inició sesión
    When hace clic en Logout
    Then visualiza nuevamente la página Login