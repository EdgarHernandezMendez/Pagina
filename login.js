document.getElementById('formularioLogin').addEventListener('submit', function(event) {
      event.preventDefault(); // Evita que el formulario se envíe automáticamente

      // Obtener valores
      const usuario = document.getElementById('usuario').value;
      const contrasena = document.getElementById('contrasena').value;

      // Validación básica
      if (usuario === 'Esthefany' && contrasena === '12345') {
        alert('Usuario o contraseña incorrectos. Intenta nuevamente')
        // Aquí podrías redirigir a otra página:
        window.location.href = "login.html";
      } else {
        alert('Inicio de sesión exitoso. ¡Bienvenido!');
      }
    });