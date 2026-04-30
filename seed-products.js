// Script to seed products in Firestore
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBaaewML8LWcBDHJcIObWPXS0rILh3YNQk",
    authDomain: "app-web-258d5.firebaseapp.com",
    projectId: "app-web-258d5",
    storageBucket: "app-web-258d5.firebasestorage.app",
    messagingSenderId: "251780423491",
    appId: "1:251780423491:web:960ff26417ea68807e19f6",
    measurementId: "G-HGJHZNPLJP"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const products = [
    {
        name: "Pantalla LCD iPhone 13",
        description: "Pantalla OLED original de alta calidad",
        price: 150.0,
        stock: 15,
        imageUrl: "https://example.com/pantalla-iphone13.jpg"
    },
    {
        name: "Batería Samsung Galaxy S21",
        description: "Batería de larga duración 4000mAh",
        price: 45.0,
        stock: 25,
        imageUrl: "https://example.com/bateria-s21.jpg"
    },
    {
        name: "Cable USB-C 2m",
        description: "Cable de carga rápida compatible",
        price: 12.0,
        stock: 50,
        imageUrl: "https://example.com/cable-usbc.jpg"
    },
    {
        name: "Protector de pantalla cristal",
        description: "Cristal templado 9H para iPhone",
        price: 8.0,
        stock: 100,
        imageUrl: "https://example.com/protector.jpg"
    },
    {
        name: "Funda silicona iPhone",
        description: "Funda resistente a caídas",
        price: 15.0,
        stock: 40,
        imageUrl: "https://example.com/funda-silicona.jpg"
    },
    {
        name: "Adaptador multi-puerto USB-C",
        description: "Adaptador con HDMI, USB y Ethernet",
        price: 22.0,
        stock: 30,
        imageUrl: "https://example.com/adaptador-usbc.jpg"
    },
    {
        name: "Cable Lightning 1m",
        description: "Cable certificado Apple",
        price: 18.0,
        stock: 35,
        imageUrl: "https://example.com/cable-lightning.jpg"
    },
    {
        name: "Auriculares Bluetooth",
        description: "Calidad de audio premium con cancelación de ruido",
        price: 65.0,
        stock: 20,
        imageUrl: "https://example.com/auriculares-bt.jpg"
    }
];

async function seedProducts() {
    try {
        // Sign in anonymously
        await signInAnonymously(auth);
        console.log('✅ Autenticado anónimamente');

        for (const product of products) {
            await addDoc(collection(db, 'products'), product);
            console.log(`Producto agregado: ${product.name}`);
        }
        console.log('✅ Todos los productos han sido agregados a Firestore');
    } catch (error) {
        console.error('Error agregando productos:', error);
    }
}

seedProducts();