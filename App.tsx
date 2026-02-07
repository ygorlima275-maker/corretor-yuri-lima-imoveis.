import React, { useEffect, useState, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { Property, SiteSettings, Delivery } from './types';
import { storageService } from './services/storageService';
import { DEFAULT_SETTINGS } from './constants';

// Pages
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import Deliveries from './pages/Deliveries';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PropertyCard from './components/PropertyCard';
import { MapPin, ArrowLeft } from 'lucide-react';

// Context
interface AppContextType {
  properties: Property[];
  deliveries: Delivery[];
  settings: SiteSettings;
  saveProperty: (p: Property) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  saveDelivery: (d: Delivery) => Promise<void>;
  deleteDelivery: (id: string) => Promise<void>;
  updateSettings: (s: SiteSettings) => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

export const useProperties = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useProperties must be used within AppProvider");
  return { properties: ctx.properties, saveProperty: ctx.saveProperty, deleteProperty: ctx.deleteProperty };
};

export const useDeliveries = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useDeliveries must be used within AppProvider");
  return { deliveries: ctx.deliveries, saveDelivery: ctx.saveDelivery, deleteDelivery: ctx.deleteDelivery };
};

export const useSettings = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useSettings must be used within AppProvider");
  return ctx.settings;
};

// --- Sub-Pages (Inline for simplicity in this file structure, normally separate files) ---

const ListingsPage: React.FC = () => {
  const { properties } = useProperties();
  const [filter, setFilter] = useState<'all' | 'sale' | 'rent'>('all');

  const filtered = properties.filter(p => filter === 'all' || p.type === filter);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">Nossos Imóveis</h1>
          <div className="flex bg-white p-1 rounded-lg shadow-sm">
            <button 
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition ${filter === 'all' ? 'bg-red-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Todos
            </button>
            <button 
              onClick={() => setFilter('sale')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition ${filter === 'sale' ? 'bg-red-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Venda
            </button>
            <button 
              onClick={() => setFilter('rent')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition ${filter === 'rent' ? 'bg-red-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Aluguel
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(p => <PropertyCard key={p.id} property={p} />)}
          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-12 text-gray-500">
              Nenhum imóvel encontrado. Adicione novos imóveis no Painel Administrativo.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const PropertyDetailsPage: React.FC = () => {
  const location = useLocation();
  const id = location.pathname.split('/').pop();
  const { properties } = useProperties();
  const property = properties.find(p => p.id === id);
  const settings = useSettings();

  if (!property) return <div className="p-12 text-center">Imóvel não encontrado.</div>;

  return (
    <div className="bg-white min-h-screen">
      <div className="h-[50vh] relative">
        <img src={property.imageUrl} alt={property.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-0 left-0 p-8 max-w-7xl w-full mx-auto">
          <Link to="/imoveis" className="inline-flex items-center text-white mb-4 hover:underline">
            <ArrowLeft size={16} className="mr-2" /> Voltar
          </Link>
          <span className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider text-white mb-2 inline-block ${property.type === 'sale' ? 'bg-red-600' : 'bg-blue-600'}`}>
            {property.type === 'sale' ? 'Venda' : 'Aluguel'}
          </span>
          <h1 className="text-4xl font-bold text-white mb-2">{property.title}</h1>
          <div className="flex items-center text-gray-200">
            <MapPin size={20} className="mr-2" /> {property.location}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Sobre o imóvel</h2>
            <div className="grid grid-cols-3 gap-4 mb-8 text-center">
              <div className="p-4 bg-gray-50 rounded-lg">
                <span className="block text-2xl font-bold text-gray-900">{property.bedrooms}</span>
                <span className="text-sm text-gray-500">Quartos</span>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <span className="block text-2xl font-bold text-gray-900">{property.bathrooms}</span>
                <span className="text-sm text-gray-500">Banheiros</span>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <span className="block text-2xl font-bold text-gray-900">{property.area}</span>
                <span className="text-sm text-gray-500">m² Área</span>
              </div>
            </div>
            <div className="prose max-w-none text-gray-600 whitespace-pre-line">
              {property.description}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 sticky top-24">
            <div className="text-3xl font-bold text-gray-900 mb-2">
               {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(property.price)}
            </div>
            <p className="text-gray-500 text-sm mb-6">Valor sujeito a alteração sem aviso prévio.</p>
            
            <a 
              href={`https://wa.me/${settings.whatsapp}?text=Olá, gostaria de saber mais sobre o imóvel: ${property.title}`}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-lg mb-4 flex justify-center items-center transition"
            >
              Chamar no WhatsApp
            </a>
            <button className="w-full border-2 border-gray-200 hover:border-gray-900 text-gray-900 font-bold py-3 px-6 rounded-lg transition">
              Agendar Visita
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactPage: React.FC = () => {
  const settings = useSettings();
  
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Entre em Contato</h1>
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="bg-gray-900 text-white p-10 md:w-1/3">
          <h3 className="text-xl font-bold mb-6">Informações</h3>
          <p className="mb-4 text-gray-300">Estamos prontos para atender você e encontrar a melhor solução imobiliária.</p>
          <div className="space-y-4 mt-8">
            <div>
              <span className="block text-xs text-gray-500 uppercase">Telefone</span>
              <span className="font-medium">{settings.contactPhone}</span>
            </div>
            {settings.email && (
              <div>
                <span className="block text-xs text-gray-500 uppercase">Email</span>
                <span className="font-medium">{settings.email}</span>
              </div>
            )}
          </div>
        </div>
        <div className="p-10 md:w-2/3">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                <input type="text" className="w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                <input type="text" className="w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
              <textarea rows={4} className="w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-2 border"></textarea>
            </div>
            <button className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition">
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// --- Layout Wrappers ---

const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

// --- Main App ---

const App: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  // Função centralizada para recarregar dados
  const refreshData = async () => {
    try {
      const [props, sets, dels] = await Promise.all([
        storageService.getProperties(),
        storageService.getSettings(),
        storageService.getDeliveries()
      ]);
      setProperties(props);
      setSettings(sets);
      setDeliveries(dels);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    }
  };

  useEffect(() => {
    const init = async () => {
        await refreshData();
        setLoading(false);
    };
    init();
  }, []);

  const saveProperty = async (p: Property) => {
    await storageService.saveProperty(p);
    await refreshData(); // Recarrega para garantir sincronia
  };

  const deleteProperty = async (id: string) => {
    await storageService.deleteProperty(id);
    await refreshData();
  };

  const saveDelivery = async (d: Delivery) => {
    await storageService.saveDelivery(d);
    await refreshData();
  };

  const deleteDelivery = async (id: string) => {
    await storageService.deleteDelivery(id);
    await refreshData();
  };

  const updateSettings = async (s: SiteSettings) => {
    await storageService.saveSettings(s);
    setSettings(s); // Atualiza localmente para feedback instantâneo
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500 animate-pulse">Carregando Banco de Dados...</div>;

  return (
    <AppContext.Provider value={{ properties, deliveries, settings, saveProperty, deleteProperty, saveDelivery, deleteDelivery, updateSettings }}>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/imoveis" element={<PublicLayout><ListingsPage /></PublicLayout>} />
          <Route path="/imovel/:id" element={<PublicLayout><PropertyDetailsPage /></PublicLayout>} />
          <Route path="/entregas" element={<PublicLayout><Deliveries /></PublicLayout>} />
          <Route path="/contato" element={<PublicLayout><ContactPage /></PublicLayout>} />
          <Route path="/sobre" element={<PublicLayout><div className="p-20 text-center max-w-2xl mx-auto"><h1 className="text-3xl font-bold mb-4">Sobre Yuri Lima</h1><p className="text-gray-600 leading-relaxed">{settings.aboutText}</p></div></PublicLayout>} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;