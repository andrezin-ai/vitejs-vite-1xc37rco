import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  BookOpen,
  Boxes,
  Calculator,
  Users,
  DollarSign,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Trash2,
  Edit,
  ChefHat,
  Calendar,
  Phone,
  FileText,
  ChevronRight,
  Filter,
  DollarSignIcon,
  Package,
  X,
  Menu
} from 'lucide-react';

// --- MOCK INITIAL DATA ---
const INITIAL_INGREDIENTS = [
  { id: '1', name: 'Farinha de Trigo', unit: 'g', quantity: 5000, minQuantity: 1000, costPerUnit: 0.006 }, // R$ 6,00 / kg
  { id: '2', name: 'Açúcar Refinado', unit: 'g', quantity: 4000, minQuantity: 1000, costPerUnit: 0.0045 }, // R$ 4,50 / kg
  { id: '3', name: 'Manteiga Sem Sal', unit: 'g', quantity: 1200, minQuantity: 500, costPerUnit: 0.035 }, // R$ 7,00 / 200g
  { id: '4', name: 'Ovos Grandes', unit: 'un', quantity: 60, minQuantity: 12, costPerUnit: 0.83 }, // R$ 10,00 / dúzia
  { id: '5', name: 'Leite Condensado', unit: 'g', quantity: 3950, minQuantity: 790, costPerUnit: 0.015 }, // R$ 6,00 / lata 395g
  { id: '6', name: 'Creme de Leite 17%', unit: 'g', quantity: 2000, minQuantity: 600, costPerUnit: 0.0175 }, // R$ 3,50 / caixinha 200g
  { id: '7', name: 'Cacau em Pó 100%', unit: 'g', quantity: 800, minQuantity: 250, costPerUnit: 0.045 }, // R$ 22,50 / 500g
  { id: '8', name: 'Embalagem para Bolo 20cm', unit: 'un', quantity: 15, minQuantity: 5, costPerUnit: 4.50 },
];

const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Bolo Red Velvet (2kg)',
    category: 'Bolos Confeitados',
    recipeYield: '1 bolo (2kg)',
    prepTimeMinutes: 120,
    ingredients: [
      { ingredientId: '1', amount: 350 },
      { ingredientId: '2', amount: 300 },
      { ingredientId: '3', amount: 150 },
      { ingredientId: '4', amount: 4 },
      { ingredientId: '5', amount: 395 },
      { ingredientId: '6', amount: 200 },
      { ingredientId: '8', amount: 1 },
    ],
    fixedCostsPercentage: 15, // gas, power, waste
    laborHours: 2.5,
    hourlyRate: 25,
    desiredProfitMargin: 50,
    calculatedCost: 48.20,
    salePrice: 140.00,
  },
  {
    id: 'p2',
    name: 'Cento de Brigadeiro Gourmet',
    category: 'Docinhos',
    recipeYield: '100 unidades',
    prepTimeMinutes: 90,
    ingredients: [
      { ingredientId: '3', amount: 40 },
      { ingredientId: '5', amount: 1185 }, // 3 latas
      { ingredientId: '6', amount: 400 },
      { ingredientId: '7', amount: 100 },
    ],
    fixedCostsPercentage: 10,
    laborHours: 1.5,
    hourlyRate: 25,
    desiredProfitMargin: 60,
    calculatedCost: 38.50,
    salePrice: 120.00,
  }
];

const INITIAL_CLIENTS = [
  { id: 'c1', name: 'Mariana Souza', phone: '(11) 98765-4321', email: 'mariana@email.com', totalOrders: 3, totalSpent: 420.00, notes: 'Prefere bolos menos doces. Alérgica a nozes.' },
  { id: 'c2', name: 'Lucas Ferreira', phone: '(11) 91234-5678', email: 'lucas@email.com', totalOrders: 1, totalSpent: 120.00, notes: 'Cliente corporativo, necessita nota.' },
  { id: 'c3', name: 'Camila Rocha', phone: '(21) 99887-7665', email: 'camila@email.com', totalOrders: 5, totalSpent: 890.00, notes: 'Cliente VIP - Aniversário do filho em Outubro.' }
];

const INITIAL_ORDERS = [
  {
    id: 'ord-101',
    code: '#1001',
    clientId: 'c1',
    clientName: 'Mariana Souza',
    clientPhone: '(11) 98765-4321',
    deliveryDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // amanhã
    deliveryTime: '15:00',
    status: 'Em Produção', // Pendente, Em Produção, Pronto, Entregue, Cancelado
    items: [{ productId: 'p1', productName: 'Bolo Red Velvet (2kg)', quantity: 1, unitPrice: 140.00 }],
    totalAmount: 140.00,
    deposit: 70.00,
    paymentStatus: 'Sinal Pago',
    notes: 'Topo de bolo escrito "Parabéns Mari" em rosa pastel.'
  },
  {
    id: 'ord-102',
    code: '#1002',
    clientId: 'c2',
    clientName: 'Lucas Ferreira',
    clientPhone: '(11) 91234-5678',
    deliveryDate: new Date().toISOString().split('T')[0], // hoje
    deliveryTime: '18:00',
    status: 'Pendente',
    items: [{ productId: 'p2', productName: 'Cento de Brigadeiro Gourmet', quantity: 1, unitPrice: 120.00 }],
    totalAmount: 120.00,
    deposit: 120.00,
    paymentStatus: 'Pago Total',
    notes: 'Entregar na recepção da empresa.'
  }
];

const INITIAL_FINANCIALS = [
  { id: 'f1', description: 'Entrada Pedido #1001 (Sinal)', amount: 70.00, type: 'receita', date: new Date().toISOString().split('T')[0], category: 'Vendas' },
  { id: 'f2', description: 'Compra de Insumos - Atacadão', amount: 145.90, type: 'despesa', date: new Date(Date.now() - 172800000).toISOString().split('T')[0], category: 'Estoque' },
  { id: 'f3', description: 'Entrada Pedido #1002 (Integral)', amount: 120.00, type: 'receita', date: new Date().toISOString().split('T')[0], category: 'Vendas' }
];

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Core Data States (persisted to localStorage if available)
  const [ingredients, setIngredients] = useState(() => {
    const saved = localStorage.getItem('doceria_ingredients');
    return saved ? JSON.parse(saved) : INITIAL_INGREDIENTS;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('doceria_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('doceria_clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('doceria_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [financials, setFinancials] = useState(() => {
    const saved = localStorage.getItem('doceria_financials');
    return saved ? JSON.parse(saved) : INITIAL_FINANCIALS;
  });

  // Modals & Forms State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'order', 'ingredient', 'product', 'client', 'financial'
  const [editingItem, setEditingItem] = useState(null);

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('doceria_ingredients', JSON.stringify(ingredients));
  }, [ingredients]);

  useEffect(() => {
    localStorage.setItem('doceria_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('doceria_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('doceria_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('doceria_financials', JSON.stringify(financials));
  }, [financials]);

  // Derived Calculations
  const lowStockIngredients = useMemo(() => {
    return ingredients.filter(i => i.quantity <= i.minQuantity);
  }, [ingredients]);

  const todayOrders = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return orders.filter(o => o.deliveryDate === today && o.status !== 'Entregue' && o.status !== 'Cancelado');
  }, [orders]);

  const pendingOrdersCount = useMemo(() => {
    return orders.filter(o => o.status === 'Pendente' || o.status === 'Em Produção').length;
  }, [orders]);

  const monthlyRevenue = useMemo(() => {
    const currentMonth = new Date().getMonth();
    return financials
      .filter(f => f.type === 'receita' && new Date(f.date).getMonth() === currentMonth)
      .reduce((acc, f) => acc + f.amount, 0);
  }, [financials]);

  const monthlyExpenses = useMemo(() => {
    const currentMonth = new Date().getMonth();
    return financials
      .filter(f => f.type === 'despesa' && new Date(f.date).getMonth() === currentMonth)
      .reduce((acc, f) => acc + f.amount, 0);
  }, [financials]);

  // Actions
  const handleOpenModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false); // Fecha o menu no celular ao clicar
  };

  // Helper function to update order status and auto-create financial entry if finished
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        // If changing to 'Entregue' and remaining balance exists, ask/record payment
        if (newStatus === 'Entregue' && o.status !== 'Entregue') {
          const remainingAmount = o.totalAmount - (o.deposit || 0);
          if (remainingAmount > 0 && o.paymentStatus !== 'Pago Total') {
            const newTrans = {
              id: 'f-' + Date.now(),
              description: `Quitação final Pedido ${o.code} (${o.clientName})`,
              amount: remainingAmount,
              type: 'receita',
              date: new Date().toISOString().split('T')[0],
              category: 'Vendas'
            };
            setFinancials(fPrev => [newTrans, ...fPrev]);
          }
        }
        return { ...o, status: newStatus, paymentStatus: newStatus === 'Entregue' ? 'Pago Total' : o.paymentStatus };
      }
      return o;
    }));
  };

  const deleteItem = (category, id) => {
    if (!window.confirm('Tem certeza que deseja excluir este item?')) return;
    if (category === 'ingredients') setIngredients(prev => prev.filter(i => i.id !== id));
    if (category === 'products') setProducts(prev => prev.filter(p => p.id !== id));
    if (category === 'clients') setClients(prev => prev.filter(c => c.id !== id));
    if (category === 'orders') setOrders(prev => prev.filter(o => o.id !== id));
    if (category === 'financials') setFinancials(prev => prev.filter(f => f.id !== id));
  };

  return (
    <div className="flex h-screen w-full bg-pink-50/40 text-slate-800 font-sans overflow-hidden">
      {/* OVERLAY PARA MOBILE */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* MENU LATERAL FIXO (ESQUERDA) */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-rose-100 flex flex-col justify-between shadow-sm transition-transform duration-300 ease-in-out flex-shrink-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div>
          {/* Logo Brand */}
          <div className="p-5 border-b border-rose-100 flex justify-between items-center bg-gradient-to-r from-rose-500 to-pink-500 text-white">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                <ChefHat className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-tight">Doceria Pro</h1>
                <p className="text-xs text-rose-100">Gestão de Confeitaria</p>
              </div>
            </div>
            {/* Botão Fechar no Mobile */}
            <button className="md:hidden text-white hover:text-rose-200 transition" onClick={() => setIsMobileMenuOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1">
            <NavItem id="dashboard" label="Painel Principal" icon={LayoutDashboard} activeTab={activeTab} setActiveTab={handleTabChange} />
            <NavItem id="orders" label="Agenda & Pedidos" icon={Calendar} badge={pendingOrdersCount} activeTab={activeTab} setActiveTab={handleTabChange} />
            <NavItem id="products" label="Receitas & Produtos" icon={BookOpen} activeTab={activeTab} setActiveTab={handleTabChange} />
            <NavItem id="inventory" label="Estoque de Insumos" icon={Boxes} badge={lowStockIngredients.length} badgeColor="bg-amber-500" activeTab={activeTab} setActiveTab={handleTabChange} />
            <NavItem id="calculator" label="Calculadora de Preço" icon={Calculator} activeTab={activeTab} setActiveTab={handleTabChange} />
            <NavItem id="clients" label="Clientes (CRM)" icon={Users} activeTab={activeTab} setActiveTab={handleTabChange} />
            <NavItem id="finances" label="Gestão Financeira" icon={DollarSign} activeTab={activeTab} setActiveTab={handleTabChange} />
          </nav>
        </div>

        {/* User profile footer */}
        <div className="p-4 border-t border-rose-100 bg-rose-50/50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-rose-200 text-rose-700 flex items-center justify-center font-bold">
              CP
            </div>
            <div className="text-xs">
              <p className="font-semibold text-slate-800">Confeitaria Ateliê</p>
              <p className="text-slate-500">Plano Profissional</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ÁREA DE CONTEÚDO (DIREITA) */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative bg-slate-50/40">
        {/* BARRA SUPERIOR (HEADER) */}
        <header className="bg-white border-b border-rose-100 p-4 px-6 flex justify-between items-center gap-4 z-10 flex-shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            {/* Botão Menu Hambúrguer (Mobile) */}
            <button
              className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-slate-800 capitalize">
                {activeTab === 'dashboard' && 'Painel Geral'}
                {activeTab === 'orders' && 'Agenda e Pedidos de Clientes'}
                {activeTab === 'products' && 'Catálogo de Produtos & Receitas'}
                {activeTab === 'inventory' && 'Estoque & Matérias-Primas'}
                {activeTab === 'calculator' && 'Calculadora Precisa de Custos'}
                {activeTab === 'clients' && 'Gestão de Clientes'}
                {activeTab === 'finances' && 'Fluxo de Caixa & Finanças'}
              </h2>
              <p className="hidden sm:block text-xs text-slate-500">Acompanhe suas vendas e produção em tempo real</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleOpenModal('order')}
              className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition shadow-sm hover:shadow-md"
            >
              <Plus className="w-4 h-4" /> <span className="hidden sm:inline">Novo Pedido</span>
            </button>
          </div>
        </header>

        {/* CONTEÚDO COM ROLAGEM INDEPENDENTE */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {activeTab === 'dashboard' && (
            <DashboardView
              orders={orders}
              ingredients={ingredients}
              lowStock={lowStockIngredients}
              todayOrders={todayOrders}
              monthlyRevenue={monthlyRevenue}
              monthlyExpenses={monthlyExpenses}
              setActiveTab={setActiveTab}
              updateOrderStatus={updateOrderStatus}
              handleOpenModal={handleOpenModal}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView
              orders={orders}
              handleOpenModal={handleOpenModal}
              updateOrderStatus={updateOrderStatus}
              deleteItem={(id) => deleteItem('orders', id)}
            />
          )}

          {activeTab === 'products' && (
            <ProductsView
              products={products}
              ingredients={ingredients}
              handleOpenModal={handleOpenModal}
              deleteItem={(id) => deleteItem('products', id)}
            />
          )}

          {activeTab === 'inventory' && (
            <InventoryView
              ingredients={ingredients}
              handleOpenModal={handleOpenModal}
              deleteItem={(id) => deleteItem('ingredients', id)}
            />
          )}

          {activeTab === 'calculator' && (
            <CalculatorView ingredients={ingredients} setProducts={setProducts} />
          )}

          {activeTab === 'clients' && (
            <ClientsView
              clients={clients}
              orders={orders}
              handleOpenModal={handleOpenModal}
              deleteItem={(id) => deleteItem('clients', id)}
            />
          )}

          {activeTab === 'finances' && (
            <FinancesView
              financials={financials}
              monthlyRevenue={monthlyRevenue}
              monthlyExpenses={monthlyExpenses}
              handleOpenModal={handleOpenModal}
              deleteItem={(id) => deleteItem('financials', id)}
            />
          )}
        </div>
      </main>

      {/* DYNAMIC MODALS */}
      {isModalOpen && (
        <ModalWrapper title={getModalTitle(modalType)} onClose={handleCloseModal}>
          {modalType === 'order' && (
            <OrderFormModal
              editingItem={editingItem}
              clients={clients}
              products={products}
              onClose={handleCloseModal}
              setOrders={setOrders}
              setFinancials={setFinancials}
            />
          )}
          {modalType === 'ingredient' && (
            <IngredientFormModal
              editingItem={editingItem}
              onClose={handleCloseModal}
              setIngredients={setIngredients}
            />
          )}
          {modalType === 'product' && (
            <ProductFormModal
              editingItem={editingItem}
              ingredients={ingredients}
              onClose={handleCloseModal}
              setProducts={setProducts}
            />
          )}
          {modalType === 'client' && (
            <ClientFormModal
              editingItem={editingItem}
              onClose={handleCloseModal}
              setClients={setClients}
            />
          )}
          {modalType === 'financial' && (
            <FinancialFormModal
              editingItem={editingItem}
              onClose={handleCloseModal}
              setFinancials={setFinancials}
            />
          )}
        </ModalWrapper>
      )}
    </div>
  );
}

// ==========================================
// SUB-COMPONENTS: NAVIGATION & DASHBOARD
// ==========================================

function NavItem({ id, label, icon: Icon, badge, badgeColor = 'bg-rose-500', activeTab, setActiveTab }) {
  const isActive = activeTab === id;
  return (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
        isActive
          ? 'bg-rose-100/70 text-rose-700 font-semibold'
          : 'text-slate-600 hover:bg-rose-50 hover:text-slate-900'
      }`}
    >
      <div className="flex items-center space-x-3">
        <Icon className={`w-5 h-5 ${isActive ? 'text-rose-600' : 'text-slate-400'}`} />
        <span>{label}</span>
      </div>
      {badge > 0 && (
        <span className={`${badgeColor} text-white text-xs px-2 py-0.5 rounded-full font-bold`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function DashboardView({ orders, ingredients, lowStock, todayOrders, monthlyRevenue, monthlyExpenses, setActiveTab, updateOrderStatus, handleOpenModal }) {
  const profit = monthlyRevenue - monthlyExpenses;

  return (
    <div className="space-y-6">
      {/* SUMMARY METRICS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Faturamento (Mês)"
          value={`R$ ${monthlyRevenue.toFixed(2)}`}
          icon={TrendingUp}
          color="bg-emerald-50 text-emerald-600"
          border="border-emerald-200"
        />
        <MetricCard
          title="Despesas (Mês)"
          value={`R$ ${monthlyExpenses.toFixed(2)}`}
          icon={TrendingDown}
          color="bg-rose-50 text-rose-600"
          border="border-rose-200"
        />
        <MetricCard
          title="Lucro Líquido"
          value={`R$ ${profit.toFixed(2)}`}
          icon={DollarSign}
          color={profit >= 0 ? "bg-blue-50 text-blue-600" : "bg-red-50 text-red-600"}
          border="border-slate-200"
        />
        <MetricCard
          title="Alertas de Estoque"
          value={`${lowStock.length} Insumos`}
          icon={AlertTriangle}
          color="bg-amber-50 text-amber-600"
          border="border-amber-200"
          onClick={() => setActiveTab('inventory')}
        />
      </div>

      {/* TODAY'S DELIVERIES & LOW STOCK ALERTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-rose-100 p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-slate-800">Entregas de Hoje ({todayOrders.length})</h3>
            </div>
            <button
              onClick={() => setActiveTab('orders')}
              className="text-xs text-rose-600 font-semibold hover:underline flex items-center gap-1"
            >
              Ver Todas <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {todayOrders.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-sm">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400 mb-2" />
              <p>Nenhuma entrega agendada para hoje!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayOrders.map(order => (
                <div key={order.id} className="p-3.5 bg-rose-50/40 rounded-xl border border-rose-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800 text-sm">{order.code}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-medium">
                        {order.deliveryTime}
                      </span>
                      <StatusBadge status={order.status} />
                    </div>
                    <p className="text-sm font-semibold text-slate-700 mt-1">{order.clientName}</p>
                    <p className="text-xs text-slate-500">
                      {order.items.map(i => `${i.quantity}x ${i.productName}`).join(', ')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => updateOrderStatus(order.id, 'Pronto')}
                      className="text-xs bg-blue-50 text-blue-600 border border-blue-200 px-2.5 py-1 rounded-lg font-semibold hover:bg-blue-100"
                    >
                      Pronto
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'Entregue')}
                      className="text-xs bg-emerald-500 text-white px-3 py-1 rounded-lg font-semibold hover:bg-emerald-600 transition"
                    >
                      Entregar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Inventory Alert Widget */}
        <div className="bg-white rounded-2xl border border-rose-100 p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Boxes className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-800">Reposição de Estoque</h3>
            </div>
          </div>

          {lowStock.length === 0 ? (
            <div className="text-center py-6 text-slate-400 text-sm">
              <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400 mb-2" />
              <p>Todos os insumos estão em nível adequado!</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {lowStock.map(item => (
                <div key={item.id} className="p-3 bg-amber-50/50 rounded-xl border border-amber-200/60 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-slate-800">{item.name}</p>
                    <p className="text-[11px] text-amber-700 font-medium">
                      Atual: {item.quantity}{item.unit} (Mín: {item.minQuantity}{item.unit})
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('inventory')}
                    className="text-xs text-amber-700 font-bold underline"
                  >
                    Repor
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, color, border, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl border ${border} p-4 shadow-sm flex items-center justify-between ${onClick ? 'cursor-pointer hover:shadow-md transition' : ''}`}
    >
      <div>
        <p className="text-xs text-slate-500 font-medium mb-1">{title}</p>
        <p className="text-xl font-bold text-slate-800">{value}</p>
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
}

// ==========================================
// SUB-COMPONENTS: ORDERS & CALENDAR
// ==========================================

function OrdersView({ orders, handleOpenModal, updateOrderStatus, deleteItem }) {
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(o => {
    const matchesStatus = filterStatus === 'Todos' || o.status === filterStatus;
    const matchesSearch = o.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || o.code.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-2xl border border-rose-100 flex flex-col md:flex-row justify-between gap-4 items-center">
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por cliente ou número..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {['Todos', 'Pendente', 'Em Produção', 'Pronto', 'Entregue', 'Cancelado'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                filterStatus === status
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="bg-white rounded-2xl border border-rose-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-rose-50/60 text-slate-600 text-xs font-bold uppercase tracking-wider border-b border-rose-100">
              <tr>
                <th className="p-3.5 pl-5">Código / Data</th>
                <th className="p-3.5">Cliente</th>
                <th className="p-3.5">Itens do Pedido</th>
                <th className="p-3.5">Valor Total</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right pr-5">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-slate-400">
                    Nenhum pedido encontrado.
                  </td>
                </tr>
              ) : (
                filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-rose-50/20 transition">
                    <td className="p-3.5 pl-5">
                      <div className="font-bold text-slate-800">{order.code}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        {order.deliveryDate} às {order.deliveryTime}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <div className="font-medium text-slate-800">{order.clientName}</div>
                      <div className="text-xs text-slate-500">{order.clientPhone}</div>
                    </td>
                    <td className="p-3.5 text-xs text-slate-600 max-w-xs">
                      {order.items.map((i, idx) => (
                        <div key={idx}>• {i.quantity}x {i.productName}</div>
                      ))}
                      {order.notes && (
                        <div className="text-[11px] text-rose-600 italic mt-1">Obs: {order.notes}</div>
                      )}
                    </td>
                    <td className="p-3.5">
                      <div className="font-bold text-slate-800">R$ {order.totalAmount.toFixed(2)}</div>
                      <div className={`text-[11px] font-semibold ${order.paymentStatus === 'Pago Total' ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {order.paymentStatus} (Sinal: R${order.deposit})
                      </div>
                    </td>
                    <td className="p-3.5">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="p-3.5 text-right pr-5">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Status Switcher Dropdown */}
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="text-xs border border-slate-200 rounded-lg p-1 bg-white font-medium focus:outline-none"
                        >
                          <option value="Pendente">Pendente</option>
                          <option value="Em Produção">Em Produção</option>
                          <option value="Pronto">Pronto</option>
                          <option value="Entregue">Entregue</option>
                          <option value="Cancelado">Cancelado</option>
                        </select>
                        <button
                          onClick={() => deleteItem(order.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition"
                          title="Excluir pedido"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    'Pendente': 'bg-amber-100 text-amber-700 border-amber-200',
    'Em Produção': 'bg-blue-100 text-blue-700 border-blue-200',
    'Pronto': 'bg-purple-100 text-purple-700 border-purple-200',
    'Entregue': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Cancelado': 'bg-rose-100 text-rose-700 border-rose-200',
  };

  return (
    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${styles[status] || 'bg-slate-100 text-slate-700'}`}>
      {status}
    </span>
  );
}

// ==========================================
// SUB-COMPONENTS: PRODUCTS & RECIPES
// ==========================================

function ProductsView({ products, ingredients, handleOpenModal, deleteItem }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">Cadastre suas receitas para calcular custos automaticamente.</p>
        <button
          onClick={() => handleOpenModal('product')}
          className="bg-rose-500 hover:bg-rose-600 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Cadastrar Produto / Receita
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map(product => {
          // Calculate cost based on current ingredient prices
          const calculatedIngredientCost = product.ingredients.reduce((acc, item) => {
            const ing = ingredients.find(i => i.id === item.ingredientId);
            return acc + (ing ? ing.costPerUnit * item.amount : 0);
          }, 0);

          const fixedCostsVal = calculatedIngredientCost * (product.fixedCostsPercentage / 100);
          const laborVal = product.laborHours * product.hourlyRate;
          const totalProductionCost = calculatedIngredientCost + fixedCostsVal + laborVal;
          const profitMarginVal = product.salePrice - totalProductionCost;
          const realMarginPercent = totalProductionCost > 0 ? (profitMarginVal / product.salePrice) * 100 : 0;

          return (
            <div key={product.id} className="bg-white border border-rose-100 rounded-2xl p-5 shadow-sm space-y-4 hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider uppercase bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full">
                      {product.category}
                    </span>
                    <h3 className="font-bold text-slate-800 text-lg mt-1">{product.name}</h3>
                  </div>
                  <button
                    onClick={() => deleteItem(product.id)}
                    className="text-slate-300 hover:text-rose-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-500 mt-1">Rendimento: {product.recipeYield}</p>

                {/* Ingredients Breakdown Mini-list */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                  <p className="text-xs font-semibold text-slate-700">Insumos na Receita:</p>
                  <ul className="text-xs text-slate-500 space-y-1">
                    {product.ingredients.map((item, idx) => {
                      const ing = ingredients.find(i => i.id === item.ingredientId);
                      return (
                        <li key={idx} className="flex justify-between">
                          <span>{ing ? ing.name : 'Insumo descontinuado'}</span>
                          <span className="font-medium text-slate-700">{item.amount}{ing ? ing.unit : ''}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Price & Margin Calculation Footer */}
              <div className="pt-3 border-t border-rose-100 bg-rose-50/30 -mx-5 -mb-5 p-4 rounded-b-2xl space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Custo Total Produção:</span>
                  <span className="font-bold text-slate-700">R$ {totalProductionCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Margem Lucro Real:</span>
                  <span className={`font-bold ${realMarginPercent >= 40 ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {realMarginPercent.toFixed(1)}% (R$ {profitMarginVal.toFixed(2)})
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm pt-1 border-t border-rose-200/60">
                  <span className="font-bold text-slate-800">Preço Venda:</span>
                  <span className="text-lg font-black text-rose-600">R$ {product.salePrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// SUB-COMPONENTS: INVENTORY
// ==========================================

function InventoryView({ ingredients, handleOpenModal, deleteItem }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">Controle o estoque de matérias-primas e custos unitários.</p>
        <button
          onClick={() => handleOpenModal('ingredient')}
          className="bg-rose-500 hover:bg-rose-600 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Cadastrar Insumo
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-rose-100 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-rose-50/60 text-slate-600 text-xs font-bold uppercase tracking-wider border-b border-rose-100">
            <tr>
              <th className="p-3.5 pl-5">Nome do Insumo</th>
              <th className="p-3.5">Unidade</th>
              <th className="p-3.5">Quantidade Atual</th>
              <th className="p-3.5">Mínimo para Alerta</th>
              <th className="p-3.5">Custo p/ Unidade</th>
              <th className="p-3.5 text-right pr-5">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ingredients.map(item => {
              const isLow = item.quantity <= item.minQuantity;
              return (
                <tr key={item.id} className="hover:bg-rose-50/20 transition">
                  <td className="p-3.5 pl-5 font-semibold text-slate-800 flex items-center gap-2">
                    {item.name}
                    {isLow && (
                      <span className="bg-amber-100 text-amber-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Baixo
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 text-slate-600 font-medium">{item.unit}</td>
                  <td className={`p-3.5 font-bold ${isLow ? 'text-amber-600' : 'text-slate-800'}`}>
                    {item.quantity} {item.unit}
                  </td>
                  <td className="p-3.5 text-slate-500">{item.minQuantity} {item.unit}</td>
                  <td className="p-3.5 text-slate-800 font-medium">
                    R$ {item.costPerUnit.toFixed(4)} / {item.unit}
                  </td>
                  <td className="p-3.5 text-right pr-5">
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-slate-300 hover:text-rose-600 p-1 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// SUB-COMPONENTS: PRICING CALCULATOR
// ==========================================

function CalculatorView({ ingredients, setProducts }) {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [fixedPercentage, setFixedPercentage] = useState(15);
  const [laborHours, setLaborHours] = useState(2);
  const [hourlyRate, setHourlyRate] = useState(20);
  const [targetMargin, setTargetMargin] = useState(50);
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('Bolos Confeitados');

  const addIngredientToCalc = (ingId) => {
    const ing = ingredients.find(i => i.id === ingId);
    if (!ing) return;
    setSelectedIngredients(prev => [...prev, { ingredientId: ing.id, amount: 100 }]);
  };

  const updateIngredientAmount = (index, amount) => {
    setSelectedIngredients(prev => {
      const copy = [...prev];
      copy[index].amount = Number(amount);
      return copy;
    });
  };

  const removeIngredientCalc = (index) => {
    setSelectedIngredients(prev => prev.filter((_, i) => i !== index));
  };

  // Calculations
  const rawIngredientsCost = selectedIngredients.reduce((acc, curr) => {
    const ing = ingredients.find(i => i.id === curr.ingredientId);
    return acc + (ing ? ing.costPerUnit * curr.amount : 0);
  }, 0);

  const fixedCostVal = rawIngredientsCost * (fixedPercentage / 100);
  const laborCostVal = laborHours * hourlyRate;
  const totalCost = rawIngredientsCost + fixedCostVal + laborCostVal;

  // Selling Price = TotalCost / (1 - (TargetMargin / 100))
  const suggestedPrice = targetMargin < 100 ? totalCost / (1 - targetMargin / 100) : totalCost * 2;
  const netProfit = suggestedPrice - totalCost;

  const handleSaveAsProduct = () => {
    if (!productName) {
      alert('Por favor, informe o nome do produto.');
      return;
    }
    const newProduct = {
      id: 'p-' + Date.now(),
      name: productName,
      category,
      recipeYield: '1 receita completa',
      prepTimeMinutes: laborHours * 60,
      ingredients: selectedIngredients,
      fixedCostsPercentage: fixedPercentage,
      laborHours,
      hourlyRate,
      desiredProfitMargin: targetMargin,
      calculatedCost: totalCost,
      salePrice: suggestedPrice
    };

    setProducts(prev => [...prev, newProduct]);
    alert('Produto salvo com sucesso no catálogo!');
    setProductName('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* LEFT CALCULATOR FORM */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-rose-100 p-5 shadow-sm space-y-5">
        <h3 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-2">
          1. Custos de Insumos & Matérias-Primas
        </h3>

        {/* Add Ingredient Selector */}
        <div className="flex gap-2">
          <select
            id="ingSelect"
            className="flex-1 p-2.5 border border-slate-200 rounded-xl text-sm bg-white"
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) {
                addIngredientToCalc(e.target.value);
                e.target.value = '';
              }
            }}
          >
            <option value="" disabled>Selecione um insumo para adicionar...</option>
            {ingredients.map(ing => (
              <option key={ing.id} value={ing.id}>
                {ing.name} (R$ {ing.costPerUnit.toFixed(3)}/{ing.unit})
              </option>
            ))}
          </select>
        </div>

        {/* Selected Ingredients List */}
        <div className="space-y-2">
          {selectedIngredients.map((item, idx) => {
            const ing = ingredients.find(i => i.id === item.ingredientId);
            const itemTotal = ing ? ing.costPerUnit * item.amount : 0;
            return (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm">
                <span className="font-semibold text-slate-800 w-1/3">{ing?.name}</span>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    value={item.amount}
                    onChange={(e) => updateIngredientAmount(idx, e.target.value)}
                    className="w-20 p-1 border border-slate-200 rounded-lg text-center font-bold"
                  />
                  <span className="text-xs text-slate-500">{ing?.unit}</span>
                </div>
                <span className="font-bold text-slate-700">R$ {itemTotal.toFixed(2)}</span>
                <button onClick={() => removeIngredientCalc(idx)} className="text-slate-400 hover:text-rose-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        <h3 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-2 pt-3">
          2. Mão de Obra e Custos Indiretos
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-600">Horas de Trabalho</label>
            <input
              type="number"
              step="0.5"
              value={laborHours}
              onChange={(e) => setLaborHours(Number(e.target.value))}
              className="w-full p-2.5 border border-slate-200 rounded-xl text-sm font-semibold mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Sua Hora de Trabalho (R$)</label>
            <input
              type="number"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full p-2.5 border border-slate-200 rounded-xl text-sm font-semibold mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600">Custos Fixos (Gás/Energia %)</label>
            <input
              type="number"
              value={fixedPercentage}
              onChange={(e) => setFixedPercentage(Number(e.target.value))}
              className="w-full p-2.5 border border-slate-200 rounded-xl text-sm font-semibold mt-1"
            />
          </div>
        </div>
      </div>

      {/* RIGHT SUMMARY & PRICE SUGGESTION */}
      <div className="bg-white rounded-2xl border border-rose-200 p-5 shadow-sm space-y-5 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-800 text-lg mb-4">Resultado da Precificação</h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Custo de Insumos:</span>
              <span className="font-semibold text-slate-800">R$ {rawIngredientsCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Custos Fixos ({fixedPercentage}%):</span>
              <span className="font-semibold text-slate-800">R$ {fixedCostVal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Mão de Obra ({laborHours}h x R${hourlyRate}):</span>
              <span className="font-semibold text-slate-800">R$ {laborCostVal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-800 font-bold pt-2 border-t border-slate-100">
              <span>CUSTO TOTAL DE PRODUÇÃO:</span>
              <span className="text-base text-slate-900">R$ {totalCost.toFixed(2)}</span>
            </div>
          </div>

          {/* Margin Slider */}
          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span>Margem de Lucro Desejada:</span>
              <span className="text-rose-600 text-sm">{targetMargin}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="80"
              value={targetMargin}
              onChange={(e) => setTargetMargin(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
          </div>

          {/* Suggested Price Highlight */}
          <div className="mt-6 p-4 bg-gradient-to-br from-rose-500 to-pink-600 text-white rounded-2xl shadow-md text-center space-y-1">
            <p className="text-xs uppercase font-bold tracking-wider text-rose-100">Preço de Venda Sugerido</p>
            <p className="text-3xl font-black">R$ {suggestedPrice.toFixed(2)}</p>
            <p className="text-xs text-rose-100">Lucro Líquido Real: R$ {netProfit.toFixed(2)}</p>
          </div>
        </div>

        {/* Save to Products Option */}
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <input
            type="text"
            placeholder="Nome do produto para salvar..."
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full p-2 border border-slate-200 rounded-xl text-xs"
          />
          <button
            onClick={handleSaveAsProduct}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold transition"
          >
            Salvar no Catálogo de Produtos
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SUB-COMPONENTS: CLIENTS (CRM)
// ==========================================

function ClientsView({ clients, orders, handleOpenModal, deleteItem }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">Histórico de compras e contatos de seus clientes.</p>
        <button
          onClick={() => handleOpenModal('client')}
          className="bg-rose-500 hover:bg-rose-600 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Cadastrar Cliente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {clients.map(client => {
          const clientOrdersCount = orders.filter(o => o.clientId === client.id).length;
          return (
            <div key={client.id} className="bg-white border border-rose-100 rounded-2xl p-5 shadow-sm space-y-3 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-slate-800 text-base">{client.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <Phone className="w-3 h-3 text-slate-400" /> {client.phone}
                  </p>
                </div>
                <button
                  onClick={() => deleteItem(client.id)}
                  className="text-slate-300 hover:text-rose-600 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {client.notes && (
                <div className="p-2.5 bg-rose-50/50 rounded-xl text-xs text-slate-600">
                  <span className="font-bold text-rose-700">Obs: </span>{client.notes}
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex justify-between text-xs text-slate-500">
                <span>Total de Pedidos: <strong className="text-slate-800">{clientOrdersCount}</strong></span>
                <span>Total Gasto: <strong className="text-emerald-600">R$ {client.totalSpent.toFixed(2)}</strong></span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// SUB-COMPONENTS: FINANCIALS
// ==========================================

function FinancesView({ financials, monthlyRevenue, monthlyExpenses, handleOpenModal, deleteItem }) {
  const profit = monthlyRevenue - monthlyExpenses;

  return (
    <div className="space-y-6">
      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-xs text-slate-500 font-medium">Entradas do Mês</p>
            <p className="text-2xl font-bold text-emerald-600">R$ {monthlyRevenue.toFixed(2)}</p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-rose-100 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-xs text-slate-500 font-medium">Saídas do Mês</p>
            <p className="text-2xl font-bold text-rose-600">R$ {monthlyExpenses.toFixed(2)}</p>
          </div>
          <div className="p-3 rounded-xl bg-rose-50 text-rose-600">
            <TrendingDown className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-xs text-slate-500 font-medium">Resultado do Período</p>
            <p className={`text-2xl font-bold ${profit >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
              R$ {profit.toFixed(2)}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-800 text-base">Lançamentos Financeiros</h3>
          <button
            onClick={() => handleOpenModal('financial')}
            className="bg-rose-500 hover:bg-rose-600 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Novo Lançamento
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-rose-100 overflow-hidden shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-rose-50/60 text-slate-600 text-xs font-bold uppercase tracking-wider border-b border-rose-100">
              <tr>
                <th className="p-3.5 pl-5">Data</th>
                <th className="p-3.5">Descrição</th>
                <th className="p-3.5">Categoria</th>
                <th className="p-3.5">Tipo</th>
                <th className="p-3.5">Valor</th>
                <th className="p-3.5 text-right pr-5">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {financials.map(item => (
                <tr key={item.id} className="hover:bg-rose-50/20 transition">
                  <td className="p-3.5 pl-5 text-xs text-slate-500">{item.date}</td>
                  <td className="p-3.5 font-medium text-slate-800">{item.description}</td>
                  <td className="p-3.5 text-xs text-slate-600">{item.category}</td>
                  <td className="p-3.5">
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
                      item.type === 'receita' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {item.type}
                    </span>
                  </td>
                  <td className={`p-3.5 font-bold ${item.type === 'receita' ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {item.type === 'receita' ? '+' : '-'} R$ {item.amount.toFixed(2)}
                  </td>
                  <td className="p-3.5 text-right pr-5">
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-slate-300 hover:text-rose-600 p-1 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MODAL DIALOG WRAPPER & FORMS
// ==========================================

function ModalWrapper({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-4 px-6 border-b border-rose-100 flex justify-between items-center bg-rose-50/50">
          <h3 className="font-bold text-slate-800 text-base">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto space-y-4">{children}</div>
      </div>
    </div>
  );
}

function getModalTitle(type) {
  if (type === 'order') return 'Novo Pedido de Cliente';
  if (type === 'ingredient') return 'Cadastrar Novo Insumo';
  if (type === 'product') return 'Cadastrar Produto / Receita';
  if (type === 'client') return 'Cadastrar Novo Cliente';
  if (type === 'financial') return 'Novo Lançamento Financeiro';
  return 'Formulário';
}

function OrderFormModal({ clients, products, onClose, setOrders, setFinancials }) {
  const [clientId, setClientId] = useState('');
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [deliveryDate, setDeliveryDate] = useState(new Date().toISOString().split('T')[0]);
  const [deliveryTime, setDeliveryTime] = useState('14:00');
  const [deposit, setDeposit] = useState(0);
  const [notes, setNotes] = useState('');

  const selectedProduct = products.find(p => p.id === productId);
  const totalAmount = selectedProduct ? selectedProduct.salePrice * quantity : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const client = clients.find(c => c.id === clientId);
    if (!client || !selectedProduct) {
      alert('Selecione o cliente e o produto.');
      return;
    }

    const orderId = 'ord-' + Date.now();
    const orderCode = '#' + Math.floor(1000 + Math.random() * 9000);

    const newOrder = {
      id: orderId,
      code: orderCode,
      clientId: client.id,
      clientName: client.name,
      clientPhone: client.phone,
      deliveryDate,
      deliveryTime,
      status: 'Pendente',
      items: [{ productId: selectedProduct.id, productName: selectedProduct.name, quantity, unitPrice: selectedProduct.salePrice }],
      totalAmount,
      deposit: Number(deposit),
      paymentStatus: Number(deposit) >= totalAmount ? 'Pago Total' : (Number(deposit) > 0 ? 'Sinal Pago' : 'Pendente'),
      notes
    };

    setOrders(prev => [newOrder, ...prev]);

    // Automatically generate financial entry for deposit if > 0
    if (Number(deposit) > 0) {
      const depositTrans = {
        id: 'f-' + Date.now(),
        description: `Sinal Pedido ${orderCode} (${client.name})`,
        amount: Number(deposit),
        type: 'receita',
        date: new Date().toISOString().split('T')[0],
        category: 'Vendas'
      };
      setFinancials(prev => [depositTrans, ...prev]);
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-bold text-slate-700">Cliente</label>
        <select
          value={clientId}
          onChange={(e) => setClientId(e.target.value)}
          required
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 bg-white"
        >
          <option value="">Selecione um cliente...</option>
          {clients.map(c => (
            <option key={c.id} value={c.id}>{c.name} - {c.phone}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <label className="text-xs font-bold text-slate-700">Produto</label>
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            required
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 bg-white"
          >
            <option value="">Selecione o produto...</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.name} (R$ {p.salePrice.toFixed(2)})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700">Qtd</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 font-bold"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-slate-700">Data Entrega</label>
          <input
            type="date"
            value={deliveryDate}
            onChange={(e) => setDeliveryDate(e.target.value)}
            required
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700">Horário</label>
          <input
            type="time"
            value={deliveryTime}
            onChange={(e) => setDeliveryTime(e.target.value)}
            required
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 p-3 bg-rose-50/50 rounded-xl border border-rose-100">
        <div>
          <label className="text-xs font-bold text-slate-700">Valor Total</label>
          <p className="text-lg font-black text-slate-800 mt-1">R$ {totalAmount.toFixed(2)}</p>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700">Valor Sinal Pago (R$)</label>
          <input
            type="number"
            value={deposit}
            onChange={(e) => setDeposit(e.target.value)}
            className="w-full p-2 border border-slate-200 rounded-lg text-sm mt-1 font-semibold"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700">Observações / Detalhes do Pedido</label>
        <textarea
          rows="2"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ex: Escrita no bolo, cores da decoração..."
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-bold text-sm transition"
      >
        Confirmar e Salvar Pedido
      </button>
    </form>
  );
}

function IngredientFormModal({ onClose, setIngredients }) {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('g');
  const [quantity, setQuantity] = useState(1000);
  const [minQuantity, setMinQuantity] = useState(200);
  const [totalCost, setTotalCost] = useState(10.00);

  const handleSubmit = (e) => {
    e.preventDefault();
    const costPerUnit = totalCost / quantity;
    const newIng = {
      id: 'ing-' + Date.now(),
      name,
      unit,
      quantity: Number(quantity),
      minQuantity: Number(minQuantity),
      costPerUnit
    };
    setIngredients(prev => [...prev, newIng]);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-bold text-slate-700">Nome do Insumo</label>
        <input
          type="text"
          required
          placeholder="Ex: Chocolate Em Pó 50%"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-slate-700">Unidade de Medida</label>
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 bg-white"
          >
            <option value="g">Grama (g)</option>
            <option value="ml">Mililitro (ml)</option>
            <option value="un">Unidade (un)</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700">Quantidade Comprada</label>
          <input
            type="number"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-slate-700">Preço Total Pago (R$)</label>
          <input
            type="number"
            step="0.01"
            required
            value={totalCost}
            onChange={(e) => setTotalCost(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700">Estoque Mínimo para Alerta</label>
          <input
            type="number"
            required
            value={minQuantity}
            onChange={(e) => setMinQuantity(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-bold text-sm transition"
      >
        Salvar Insumo no Estoque
      </button>
    </form>
  );
}

function ProductFormModal({ ingredients, onClose, setProducts }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Bolos Confeitados');
  const [salePrice, setSalePrice] = useState(50.00);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProd = {
      id: 'p-' + Date.now(),
      name,
      category,
      recipeYield: '1 unidade',
      prepTimeMinutes: 60,
      ingredients: [],
      fixedCostsPercentage: 15,
      laborHours: 1,
      hourlyRate: 20,
      desiredProfitMargin: 50,
      calculatedCost: 20.00,
      salePrice: Number(salePrice)
    };
    setProducts(prev => [...prev, newProd]);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-bold text-slate-700">Nome do Produto</label>
        <input
          type="text"
          required
          placeholder="Ex: Cupcake de Ninho com Nutella"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
        />
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700">Categoria</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 bg-white"
        >
          <option value="Bolos Confeitados">Bolos Confeitados</option>
          <option value="Docinhos">Docinhos</option>
          <option value="Sobremesas">Sobremesas</option>
          <option value="Kits Festa">Kits Festa</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700">Preço de Venda Praticado (R$)</label>
        <input
          type="number"
          step="0.5"
          required
          value={salePrice}
          onChange={(e) => setSalePrice(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 font-bold"
        />
      </div>

      <p className="text-xs text-slate-400">
        Dica: Você também pode salvar receitas detalhadas diretamente na aba <strong>Calculadora de Preço</strong>.
      </p>

      <button
        type="submit"
        className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-bold text-sm transition"
      >
        Salvar Produto
      </button>
    </form>
  );
}

function ClientFormModal({ onClose, setClients }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newClient = {
      id: 'c-' + Date.now(),
      name,
      phone,
      totalOrders: 0,
      totalSpent: 0,
      notes
    };
    setClients(prev => [...prev, newClient]);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-bold text-slate-700">Nome do Cliente</label>
        <input
          type="text"
          required
          placeholder="Ex: Ana Maria Silva"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
        />
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700">Telefone / WhatsApp</label>
        <input
          type="text"
          required
          placeholder="(11) 99999-8888"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
        />
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700">Preferências / Observações</label>
        <textarea
          rows="3"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ex: Restrições alimentares, aniversários..."
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-bold text-sm transition"
      >
        Cadastrar Cliente
      </button>
    </form>
  );
}

function FinancialFormModal({ onClose, setFinancials }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState(50);
  const [type, setType] = useState('despesa');
  const [category, setCategory] = useState('Estoque');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTrans = {
      id: 'f-' + Date.now(),
      description,
      amount: Number(amount),
      type,
      date: new Date().toISOString().split('T')[0],
      category
    };
    setFinancials(prev => [newTrans, ...prev]);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-bold text-slate-700">Descrição do Lançamento</label>
        <input
          type="text"
          required
          placeholder="Ex: Compra de embalagens na loja X"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-slate-700">Tipo de Lançamento</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 bg-white font-bold"
          >
            <option value="receita">Receita (Entrada)</option>
            <option value="despesa">Despesa (Saída)</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700">Valor (R$)</label>
          <input
            type="number"
            step="0.01"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 font-bold"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700">Categoria</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-2.5 border border-slate-200 rounded-xl text-sm mt-1 bg-white"
        >
          <option value="Estoque">Insumos / Estoque</option>
          <option value="Embalagens">Embalagens</option>
          <option value="Vendas">Vendas Diretas</option>
          <option value="Equipamentos">Equipamentos</option>
          <option value="Outros">Outros</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-bold text-sm transition"
      >
        Confirmar Lançamento
      </button>
    </form>
  );
}