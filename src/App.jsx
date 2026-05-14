import Header from './components/Header'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar' 

function App() {
  return (
    <>
      <div className='min-h-screen flex flex-col'>
        <Header titulo="Mi primera APP v2" />
        <main className='flex-grow container mx-auto p-10'>
          <div className='flex gap-6'>
            <div className='bg-white p-8 shadow-lg rounded-lg flex-1'>
              <p className='text-gray-600'>Mostrar espacio</p>

            </div>
          </div>
        </main>
        <Sidebar />
        <Footer />
      </div>
    </>
  );
}

export default App