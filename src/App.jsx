import React, { Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';
import './App.css';

const JokesWidget = React.lazy(() => import('jokes_app/JokesWidget'));
const DogsWidget = React.lazy(() => import('dogs_app/DogsWidget'));

function App() {
  return (
    <div className="App" style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <header style={{ borderBottom: '2px solid #ccc', marginBottom: '20px', paddingBottom: '10px' }}>
        <h1 style={{ color: '#333' }}>Microfrontend Shell - PoC Perú</h1>
        <p>Este es el contenedor principal. Carga dos microfrontends independientes.</p>
        <p><strong>Demostración de Resiliencia:</strong> Intenta detener la terminal que sirve uno de los MFEs (ej. puerto 5001 o 5002) y recarga esta página. ¡El otro MFE seguirá funcionando!</p>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        
        <section className="mfe-container">
          <ErrorBoundary>
            <Suspense fallback={<div>Cargando Servicio de Chistes...</div>}>
              <JokesWidget />
            </Suspense>
          </ErrorBoundary>
        </section>

        <section className="mfe-container">
          <ErrorBoundary>
            <Suspense fallback={<div>Cargando Servicio de Perros...</div>}>
              <DogsWidget />
            </Suspense>
          </ErrorBoundary>
        </section>

      </main>

      <footer style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #ccc', fontSize: '0.9em', color: '#666', textAlign: 'center' }}>
        PoC Perú - React + Vite Module Federation
      </footer>
    </div>
  );
}

export default App;
