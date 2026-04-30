// Firebase Auth - Browser compatible version
(function() {
  'use strict';

  const firebaseConfig = {
    apiKey: "AIzaSyBaaewML8LWcBDHJcIObWPXS0rILh3YNQk",
    authDomain: "app-web-258d5.firebaseapp.com",
    projectId: "app-web-258d5",
    storageBucket: "app-web-258d5.firebasestorage.app",
    messagingSenderId: "251780423491",
    appId: "1:251780423491:web:960ff26417ea68807e19f6",
    measurementId: "G-HGJHZNPLJP"
  };

  window.__AUTH_JS_LOADED = true;

  function initFirebase() {
    if (!window.firebase) {
      console.error('Firebase SDK no está disponible');
      window.__AUTH_JS_ERROR = 'Firebase SDK no disponible';
      return;
    }

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }

    const auth = firebase.auth();
    const db = firebase.firestore();

    window.__AUTH_JS_INIT = true;
    console.log('✅ Firebase inicializado');

    auth.onAuthStateChanged((user) => {
      if (user) {
        console.log('Usuario autenticado:', user.email);
        if (window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
          window.location.href = 'ventas.html';
        }
      } else {
        console.log('No hay usuario autenticado');
      }
    });

    setupEventListeners(auth, db);
  }

  function setupEventListeners(auth, db) {
    const authForm = document.getElementById('auth-form');
    const googleBtn = document.getElementById('google-btn');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const registerLink = document.getElementById('register-link');
    const btnAction = document.getElementById('btn-action');
    const toggleText = document.getElementById('toggle-text');

    let isRegistering = false;

    if (registerLink) {
      registerLink.addEventListener('click', (e) => {
        e.preventDefault();
        isRegistering = !isRegistering;
        if (isRegistering) {
          btnAction.textContent = 'Registrarse';
          registerLink.textContent = 'Inicia sesión aquí';
          toggleText.textContent = '¿Ya tienes cuenta?';
        } else {
          btnAction.textContent = 'Entrar';
          registerLink.textContent = 'Regístrate aquí';
          toggleText.textContent = '¿No tienes cuenta?';
        }
      });
    }

    async function registerUserInFirestore(user) {
      const userData = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || user.email.split('@')[0],
        photoURL: user.photoURL || null,
        fechaRegistro: new Date(),
        ultimoLogin: new Date(),
        rol: 'vendedor',
        estado: 'activo'
      };
      await db.collection('usuarios').doc(user.uid).set(userData, { merge: true });
      console.log('Usuario guardado en Firestore:', user.uid);
    }

    function handleAuthError(errorCode) {
      const messages = {
        'auth/email-already-in-use': 'El correo electrónico ya está en uso.',
        'auth/weak-password': 'La contraseña es muy débil (mínimo 6 caracteres).',
        'auth/invalid-credential': 'Credenciales incorrectas. Verifica tu correo y contraseña.',
        'auth/user-not-found': 'El usuario no existe.',
        'auth/wrong-password': 'Contraseña incorrecta.',
        'auth/popup-closed-by-user': 'La ventana de inicio de sesión se cerró.',
        'auth/operation-not-allowed': 'El inicio de sesión no está habilitado.',
        'auth/popup-blocked': 'El navegador bloqueó la ventana emergente.'
      };
      alert(messages[errorCode] || 'Ocurrió un error: ' + errorCode);
    }

    if (authForm) {
      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (!email || !password) {
          alert('Por favor completa todos los campos');
          return;
        }

        btnAction.disabled = true;
        const originalText = btnAction.textContent;
        btnAction.textContent = 'Procesando...';

        try {
          if (isRegistering) {
            const userCredential = await auth.createUserWithEmailAndPassword(email, password);
            await registerUserInFirestore(userCredential.user);
            alert('¡Cuenta creada con éxito!');
            emailInput.value = '';
            passwordInput.value = '';
          } else {
            await auth.signInWithEmailAndPassword(email, password);
            console.log('Login successful');
          }
        } catch (error) {
          console.error('Auth error:', error);
          handleAuthError(error.code);
        } finally {
          btnAction.disabled = false;
          btnAction.textContent = originalText;
        }
      });
    }

    if (googleBtn) {
      googleBtn.addEventListener('click', async () => {
        googleBtn.disabled = true;
        const originalText = googleBtn.textContent;
        googleBtn.textContent = 'Cargando...';

        try {
          const provider = new firebase.auth.GoogleAuthProvider();
          provider.setCustomParameters({ prompt: 'select_account' });
          const result = await auth.signInWithPopup(provider);
          await registerUserInFirestore(result.user);
          console.log('Google login successful');
        } catch (error) {
          console.error('Google auth error:', error);
          handleAuthError(error.code);
          googleBtn.disabled = false;
          googleBtn.textContent = originalText;
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFirebase);
  } else {
    initFirebase();
  }
})();