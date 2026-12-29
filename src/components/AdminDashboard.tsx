import { useEffect, useMemo, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Bell,
  Box,
  Check,
  ChevronDown,
  Crown,
  Download,
  Edit3,
  Eye,
  Gift,
  Image as ImageIcon,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Package,
  Percent,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Star,
  Trash2,
  TrendingDown,
  TrendingUp,
  UploadCloud,
  UserRound,
  Users,
  Warehouse,
  X,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import './AdminDashboard.css'
import './AdminDashboardEnhancements.css'

const collections = ['Sarees', 'Salwars', 'Salwar Materials', 'Fabrics'] as const
type Collection = (typeof collections)[number]

type AdminProduct = {
  id: number
  name: string
  collection: Collection
  price: number
  stock: number
  status: 'In Stock' | 'Low Stock' | 'Out of Stock'
  rating: number
  sales: number
  image: string
  images: string[]
}

type AdminOrder = {
  id: string
  customer: string
  date: string
  amount: number
  payment: 'Paid' | 'Pending'
  status: 'Processing' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled'
}

type AdminCustomer = {
  name: string
  collection: Collection
  spend: number
  points: number
  email: string
  status: 'Active' | 'New'
}

type ProductDraft = Pick<AdminProduct, 'name' | 'collection' | 'price' | 'stock' | 'image' | 'images'>

const initialProducts: AdminProduct[] = [
  { id: 1, name: 'Noor Zari Silk Saree', collection: 'Sarees', price: 12990, stock: 18, status: 'In Stock', rating: 4.9, sales: 124, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80', images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80'] },
  { id: 2, name: 'Aara Hand-Embroidered Salwar', collection: 'Salwars', price: 6490, stock: 7, status: 'Low Stock', rating: 4.8, sales: 98, image: 'https://images.unsplash.com/photo-1583391733981-849c1f3b6e1d?auto=format&fit=crop&w=300&q=80', images: ['https://images.unsplash.com/photo-1583391733981-849c1f3b6e1d?auto=format&fit=crop&w=300&q=80'] },
  { id: 3, name: 'Mira Organza Salwar Material', collection: 'Salwar Materials', price: 8990, stock: 31, status: 'In Stock', rating: 4.7, sales: 76, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=300&q=80', images: ['https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=300&q=80'] },
  { id: 4, name: 'Ishita Mirrorwork Fabric', collection: 'Fabrics', price: 3490, stock: 0, status: 'Out of Stock', rating: 4.6, sales: 52, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=300&q=80', images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=300&q=80'] },
  { id: 5, name: 'Saanjh Banarasi Silk Saree', collection: 'Sarees', price: 14990, stock: 12, status: 'In Stock', rating: 4.8, sales: 116, image: 'https://images.unsplash.com/photo-1610189028781-d4f5a5b3a0b7?auto=format&fit=crop&w=300&q=80', images: ['https://images.unsplash.com/photo-1610189028781-d4f5a5b3a0b7?auto=format&fit=crop&w=300&q=80'] },
]

const initialOrders: AdminOrder[] = [
  { id: 'BG2026123456', customer: 'Ananya Mehta', date: '08 Dec 2026', amount: 12990, payment: 'Paid', status: 'Delivered' },
  { id: 'BG2026129871', customer: 'Rhea Kapoor', date: '08 Dec 2026', amount: 6480, payment: 'Paid', status: 'Shipped' },
  { id: 'BG2026127742', customer: 'Priya Shah', date: '07 Dec 2026', amount: 8990, payment: 'Pending', status: 'Processing' },
  { id: 'BG2026126512', customer: 'Meera Nair', date: '07 Dec 2026', amount: 21990, payment: 'Paid', status: 'Packed' },
]

const initialCustomers: AdminCustomer[] = [
  { name: 'Ananya Mehta', collection: 'Sarees', spend: 12490, points: 1250, email: 'ananya@example.test', status: 'Active' },
  { name: 'Rhea Kapoor', collection: 'Salwars', spend: 7850, points: 840, email: 'rhea@example.test', status: 'Active' },
  { name: 'Priya Shah', collection: 'Fabrics', spend: 4200, points: 420, email: 'priya@example.test', status: 'New' },
  { name: 'Meera Nair', collection: 'Salwar Materials', spend: 16880, points: 1680, email: 'meera@example.test', status: 'Active' },
]

const salesData = [
  { month: 'Jul', sales: 38 }, { month: 'Aug', sales: 46 }, { month: 'Sep', sales: 43 },
  { month: 'Oct', sales: 58 }, { month: 'Nov', sales: 68 }, { month: 'Dec', sales: 84 },
]

const defaultAdminSettings = {
  storeName: 'BAGGRABS TRENDY BOUTIQUE',
  supportEmail: 'care@baggrabs.com',
  phone: '+91 98765 43210',
  freeShipping: '₹2,999',
  standardDelivery: '4–6 working days',
  expressDelivery: '₹299 · 1–2 days',
}

const sections = [
  'Overview',
  'Products',
  'Categories',
  'Inventory',
  'Orders',
  'Customers',
  'Coupons & Offers',
  'BOGO & Bundles',
  'Rewards',
  'Gift Cards',
  'Reviews',
  'Media Library',
  'Reports',
  'Settings',
] as const
type Section = (typeof sections)[number]

const formatPrice = (value: number) => `₹${value.toLocaleString('en-IN')}`
const demoDate = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

function downloadCsv(filename: string, rows: Array<Array<string | number>>) {
  const contents = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob([contents], { type: 'text/csv;charset=utf-8' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function stockStatus(stock: number): AdminProduct['status'] {
  if (stock <= 0) return 'Out of Stock'
  if (stock <= 10) return 'Low Stock'
  return 'In Stock'
}

function StatCard({
  title,
  value,
  change,
  up,
  icon,
  onClick,
}: {
  title: string
  value: string
  change: string
  up?: boolean
  icon: ReactNode
  onClick?: () => void
}) {
  const content = <><div>{icon}</div><span>{title}</span><strong>{value}</strong><small className={up ? 'up' : ''}>{up ? <TrendingUp /> : <TrendingDown />}{change}</small></>
  return onClick
    ? <button className="admin-stat-card" onClick={onClick}>{content}</button>
    : <article className="admin-stat-card">{content}</article>
}

export function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [active, setActive] = useState<Section>('Overview')
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [products, setProducts] = useState(initialProducts)
  const [orders, setOrders] = useState(initialOrders)
  const [search, setSearch] = useState('')
  const [productModal, setProductModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<AdminProduct | null>(null)
  const [deleteProductId, setDeleteProductId] = useState<number | null>(null)
  const [notice, setNotice] = useState('')

  const query = search.trim().toLowerCase()
  const filteredProducts = useMemo(() => products.filter((product) => `${product.name} ${product.collection}`.toLowerCase().includes(query)), [products, query])
  const filteredOrders = useMemo(() => orders.filter((order) => `${order.id} ${order.customer} ${order.status}`.toLowerCase().includes(query)), [orders, query])
  const filteredCustomers = useMemo(() => initialCustomers.filter((customer) => `${customer.name} ${customer.email} ${customer.collection}`.toLowerCase().includes(query)), [query])
  const pendingOrders = orders.filter((order) => ['Processing', 'Packed'].includes(order.status) || order.payment === 'Pending').length
  const unreadNotifications = orders.filter((order) => order.status === 'Processing' || order.payment === 'Pending').length

  const updateOrderStatus = (id: string, status: AdminOrder['status']) => {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order))
    setNotice(`Order ${id} updated to ${status}. This change is local to this demo.`)
  }

  const saveProduct = (draft: ProductDraft) => {
    if (editingProduct) {
      setProducts((current) => current.map((product) => product.id === editingProduct.id
        ? { ...product, ...draft, status: stockStatus(draft.stock) }
        : product))
      setNotice(`${draft.name} updated in the local catalogue.`)
    } else {
      setProducts((current) => [{
        id: Date.now(),
        ...draft,
        status: stockStatus(draft.stock),
        rating: 0,
        sales: 0,
      }, ...current])
      setNotice(`${draft.name} added to the local catalogue.`)
    }
    setProductModal(false)
    setEditingProduct(null)
  }

  const confirmProductDelete = () => {
    if (deleteProductId === null) return
    const product = products.find((item) => item.id === deleteProductId)
    setProducts((current) => current.filter((item) => item.id !== deleteProductId))
    setNotice(product ? `${product.name} removed from the local catalogue.` : 'Product removed from the local catalogue.')
    setDeleteProductId(null)
  }

  const exportProducts = () => downloadCsv('baggrabs-products-demo.csv', [
    ['Name', 'Collection', 'Price', 'Stock', 'Status'],
    ...filteredProducts.map((product) => [product.name, product.collection, product.price, product.stock, product.status]),
  ])

  const navIcon = (section: Section) => {
    if (section === 'Overview') return <LayoutDashboard />
    if (section === 'Products') return <Package />
    if (section === 'Categories') return <Box />
    if (section === 'Inventory') return <Warehouse />
    if (section === 'Orders') return <ShoppingBag />
    if (section === 'Customers') return <Users />
    if (section === 'Coupons & Offers') return <Percent />
    if (section === 'BOGO & Bundles') return <Gift />
    if (section === 'Rewards') return <Crown />
    if (section === 'Gift Cards') return <Gift />
    if (section === 'Reviews') return <Star />
    if (section === 'Media Library') return <ImageIcon />
    if (section === 'Reports') return <BarChart3 />
    return <Settings />
  }

  const closeTransientMenus = () => {
    setMobileOpen(false)
    setProfileOpen(false)
    setNotificationsOpen(false)
  }

  const showSection = () => {
    if (active === 'Overview') return <Overview products={products} orders={orders} customers={initialCustomers} onNavigate={setActive} />
    if (active === 'Products') return <ProductsView products={filteredProducts} query={search} onSearchClear={() => setSearch('')} onNotice={setNotice} onAdd={() => { setEditingProduct(null); setProductModal(true) }} onEdit={(product) => { setEditingProduct(product); setProductModal(true) }} onView={setSelectedProduct} onDelete={setDeleteProductId} onExport={exportProducts} />
    if (active === 'Categories') return <CategoriesView products={products} />
    if (active === 'Inventory') return <InventoryView products={products} onUpdate={(id, stock) => setProducts((current) => current.map((product) => product.id === id ? { ...product, stock, status: stockStatus(stock) } : product))} />
    if (active === 'Orders') return <OrdersView orders={filteredOrders} onUpdateStatus={updateOrderStatus} onExport={() => downloadCsv('baggrabs-orders-demo.csv', [['Order ID', 'Customer', 'Date', 'Amount', 'Payment', 'Status'], ...filteredOrders.map((order) => [order.id, order.customer, order.date, order.amount, order.payment, order.status])])} />
    if (active === 'Customers') return <CustomersView customers={filteredCustomers} onExport={() => downloadCsv('baggrabs-customers-demo.csv', [['Name', 'Email', 'Collection', 'Lifetime spend', 'Points', 'Status'], ...filteredCustomers.map((customer) => [customer.name, customer.email, customer.collection, customer.spend, customer.points, customer.status])])} />
    if (active === 'Coupons & Offers') return <OffersView onNotice={setNotice} />
    if (active === 'BOGO & Bundles') return <BogoBundlesView onNotice={setNotice} />
    if (active === 'Rewards') return <RewardsView />
    if (active === 'Gift Cards') return <GiftCardsView onNotice={setNotice} />
    if (active === 'Reviews') return <ReviewsView onNotice={setNotice} />
    if (active === 'Media Library') return <MediaView onNotice={setNotice} />
    if (active === 'Reports') return <ReportsView products={products} orders={orders} onExport={() => downloadCsv('baggrabs-report-demo.csv', [['Metric', 'Value'], ['Orders', orders.length], ['Products', products.length], ['Customers', initialCustomers.length], ['Sample order sales', orders.reduce((sum, order) => sum + order.amount, 0)]])} />
    return <SettingsView onNotice={setNotice} />
  }

  return (
    <div className={`admin-app ${collapsed ? 'collapsed' : ''}`}>
      <aside className={`admin-sidebar ${mobileOpen ? 'mobile-open' : ''}`} aria-label="Admin sidebar">
        <div className="admin-brand">
          <div aria-hidden="true"><span>B</span></div>
          {!collapsed && <strong>BAGGRABS<small>Owner Studio</small></strong>}
        </div>
        <nav aria-label="Admin navigation">
          {sections.map((section) => (
            <button
              key={section}
              className={active === section ? 'active' : ''}
              aria-current={active === section ? 'page' : undefined}
              aria-label={section}
              title={collapsed ? section : undefined}
              onClick={() => { setActive(section); closeTransientMenus() }}
            >
              {navIcon(section)}
              {!collapsed && <span>{section}</span>}
              {section === 'Orders' && !collapsed && pendingOrders > 0 && <small>{pendingOrders}</small>}
            </button>
          ))}
        </nav>
        <button className="admin-sidebar-logout" onClick={onLogout} aria-label="Sign out"><LogOut />{!collapsed && 'Sign Out'}</button>
      </aside>

      <div className="admin-shell">
        <header className="admin-topbar">
          <button className="admin-menu-button" aria-label="Open admin navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><Menu /></button>
          <button className="admin-collapse" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-pressed={collapsed} onClick={() => setCollapsed((value) => !value)}><Menu /></button>
          <label className="admin-search">
            <Search aria-hidden="true" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${active.toLowerCase()}…`} aria-label={`Search ${active}`} />
            {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search"><X /></button>}
          </label>
          <div className="admin-top-actions">
            <div className="admin-notification-wrap">
              <button className="admin-notification" aria-label={`Notifications${unreadNotifications ? `, ${unreadNotifications} unread` : ''}`} aria-expanded={notificationsOpen} onClick={() => { setNotificationsOpen((value) => !value); setProfileOpen(false) }}>
                <Bell />{unreadNotifications > 0 && <span>{unreadNotifications}</span>}
              </button>
              <AnimatePresence>
                {notificationsOpen && <motion.div className="admin-notification-menu" role="dialog" aria-label="Admin notifications" initial={{ opacity: 0, y: -7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }}>
                  <strong>Local demo updates</strong>
                  {orders.filter((order) => order.status === 'Processing' || order.payment === 'Pending').slice(0, 3).map((order) => <button key={order.id} onClick={() => { setActive('Orders'); closeTransientMenus() }}><span>{order.id}</span><small>{order.status} · {order.payment}</small></button>)}
                  {unreadNotifications === 0 && <p>No pending demo updates.</p>}
                </motion.div>}
              </AnimatePresence>
            </div>
            <button className="admin-profile-button" aria-label="Admin profile menu" aria-expanded={profileOpen} onClick={() => { setProfileOpen((value) => !value); setNotificationsOpen(false) }}>
              <div>AM</div><span><strong>Aanya Malhotra</strong><small>Owner · Demo profile</small></span><ChevronDown />
            </button>
            <AnimatePresence>
              {profileOpen && <motion.div className="admin-profile-menu" role="menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <button role="menuitem" onClick={() => { setActive('Settings'); closeTransientMenus() }}><UserRound /> My Profile</button>
                <button role="menuitem" onClick={() => { setActive('Settings'); closeTransientMenus() }}><Settings /> Account Settings</button>
                <button role="menuitem" onClick={onLogout}><LogOut /> Sign Out</button>
              </motion.div>}
            </AnimatePresence>
          </div>
        </header>

        <main className="admin-content">
          {notice && <motion.div className="admin-notice" role="status" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}><Check />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message"><X /></button></motion.div>}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
              {showSection()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <AnimatePresence>
        {mobileOpen && <motion.button className="admin-mobile-backdrop" aria-label="Close admin menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />}
      </AnimatePresence>
      <AnimatePresence>
        {productModal && <ProductModal product={editingProduct} onClose={() => { setProductModal(false); setEditingProduct(null) }} onSave={saveProduct} />}
      </AnimatePresence>
      <AnimatePresence>
        {deleteProductId !== null && <ConfirmDialog title="Remove this product?" description="This removes the item from the local demo catalogue only." onCancel={() => setDeleteProductId(null)} onConfirm={confirmProductDelete} />}
      </AnimatePresence>
      <AnimatePresence>
        {selectedProduct && <ProductDetailsModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
      </AnimatePresence>
    </div>
  )
}

function Overview({ products, orders, customers, onNavigate }: { products: AdminProduct[]; orders: AdminOrder[]; customers: AdminCustomer[]; onNavigate: (section: Section) => void }) {
  const [range, setRange] = useState(6)
  const lowStock = products.filter((product) => product.stock > 0 && product.stock <= 10)
  const totalSales = orders.reduce((sum, order) => sum + order.amount, 0)
  const pendingCount = orders.filter((order) => ['Processing', 'Packed'].includes(order.status) || order.payment === 'Pending').length
  const orderGroups = [
    { name: 'Delivered', value: orders.filter((order) => order.status === 'Delivered').length, color: '#174B3A' },
    { name: 'In transit', value: orders.filter((order) => order.status === 'Shipped' || order.status === 'Out for Delivery').length, color: '#D6B56D' },
    { name: 'Processing', value: orders.filter((order) => ['Processing', 'Packed'].includes(order.status)).length, color: '#802D42' },
  ].filter((group) => group.value > 0)
  const chartOrders = orderGroups.length ? orderGroups : [{ name: 'No orders', value: 1, color: '#D6B56D' }]

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div><p>LOCAL DEMO DATA · {demoDate.toUpperCase()}</p><h1>Good morning, <em>Aanya.</em></h1><span>Sample workspace overview; figures are not live analytics.</span></div>
        <button onClick={() => downloadCsv('baggrabs-overview-demo.csv', [['Metric', 'Value'], ['Sample sales', totalSales], ['Orders', orders.length], ['Products', products.length], ['Customers', customers.length], ['Low stock products', lowStock.length], ['Pending orders', pendingCount]])}><Download /> Export Report</button>
      </div>
      <div className="admin-stat-grid">
        <StatCard title="Total Sales" value={formatPrice(totalSales)} change="Local order sample" up icon={<IndianRupee />} />
        <StatCard title="Total Orders" value={String(orders.length)} change="Saved demo orders" up icon={<ShoppingBag />} onClick={() => onNavigate('Orders')} />
        <StatCard title="Total Products" value={String(products.length)} change="Local catalogue" up icon={<Package />} onClick={() => onNavigate('Products')} />
        <StatCard title="Total Customers" value={String(customers.length)} change="Sample profiles" up icon={<Users />} onClick={() => onNavigate('Customers')} />
        <StatCard title="Low Stock Products" value={String(lowStock.length)} change="Restock attention" icon={<AlertTriangle />} onClick={() => onNavigate('Inventory')} />
        <StatCard title="Pending Orders" value={String(pendingCount)} change="Processing / unpaid" icon={<ShoppingBag />} onClick={() => onNavigate('Orders')} />
      </div>
      <div className="admin-overview-grid">
        <section className="admin-chart-card">
          <div className="admin-card-heading"><div><p>SALES ANALYTICS · SAMPLE SERIES</p><h2>Monthly Revenue</h2></div><label className="admin-chart-range">Period<select value={range} onChange={(event) => setRange(Number(event.target.value))}><option value={3}>Last 3 months</option><option value={6}>Last 6 months</option></select></label></div>
          <div className="admin-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={salesData.slice(-range)} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}><defs><linearGradient id="sales" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#174B3A" stopOpacity={0.22} /><stop offset="95%" stopColor="#174B3A" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#EEE8DC" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}k`, 'Sample revenue']} /><Area type="monotone" dataKey="sales" stroke="#174B3A" fill="url(#sales)" strokeWidth={3} /></AreaChart></ResponsiveContainer></div>
        </section>
        <section className="admin-chart-card order-chart">
          <div className="admin-card-heading"><div><p>ORDER STATUS · SAMPLE DATA</p><h2>Distribution</h2></div></div>
          <div className="admin-pie"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={chartOrders} dataKey="value" innerRadius={58} outerRadius={78} paddingAngle={4}>{chartOrders.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="admin-pie-label"><strong>{orders.length}</strong><span>Orders</span></div></div>
          <div className="admin-pie-legend">{orderGroups.length ? orderGroups.map((item) => <span key={item.name}><i style={{ background: item.color }} />{item.name}<strong>{Math.round(item.value / orders.length * 100)}%</strong></span>) : <span>No order records in this view.</span>}</div>
        </section>
      </div>
      <div className="admin-overview-bottom">
        <section><div className="admin-card-heading"><div><p>RECENT ORDERS · LOCAL SAMPLE</p><h2>Latest Activity</h2></div><button onClick={() => onNavigate('Orders')}>View All <ArrowUpRight /></button></div>
          {orders.length ? <div className="admin-table">{orders.slice(0, 4).map((order) => <div className="admin-table-row" key={order.id}><div><strong>{order.id}</strong><span>{order.customer}</span></div><span>{order.date}</span><strong>{formatPrice(order.amount)}</strong><small className={`status ${order.status.toLowerCase().replaceAll(' ', '-')}`}>{order.status}</small></div>)}</div> : <EmptyState title="No orders yet" text="New local demo orders will appear here." />}
        </section>
        <section><div className="admin-card-heading"><div><p>BESTSELLERS · MOCK COUNTS</p><h2>Top Products</h2></div><button onClick={() => onNavigate('Products')}>Catalogue <ArrowUpRight /></button></div>
          {products.length ? <div className="admin-bestsellers">{[...products].sort((a, b) => b.sales - a.sales).slice(0, 3).map((product, index) => <div key={product.id}><span>0{index + 1}</span>{product.image ? <img src={product.image} alt={product.name} /> : <div className="admin-image-placeholder"><ImageIcon /></div>}<div><strong>{product.name}</strong><small>{product.collection}</small></div><b>{product.sales} sold</b></div>)}</div> : <EmptyState title="No products yet" text="Add a catalogue item to populate this list." />}
        </section>
      </div>
    </div>
  )
}

function ProductsView({
  products,
  query,
  onSearchClear,
  onNotice,
  onAdd,
  onEdit,
  onView,
  onDelete,
  onExport,
}: {
  products: AdminProduct[]
  query: string
  onSearchClear: () => void
  onNotice: (message: string) => void
  onAdd: () => void
  onEdit: (product: AdminProduct) => void
  onView: (product: AdminProduct) => void
  onDelete: (id: number) => void
  onExport: () => void
}) {
  const [collectionFilter, setCollectionFilter] = useState<'All Collections' | Collection>('All Collections')
  const [sort, setSort] = useState('name')
  const visibleProducts = useMemo(() => {
    const filtered = collectionFilter === 'All Collections' ? products : products.filter((product) => product.collection === collectionFilter)
    return [...filtered].sort((first, second) => {
      if (sort === 'price-low') return first.price - second.price
      if (sort === 'price-high') return second.price - first.price
      if (sort === 'stock-low') return first.stock - second.stock
      return first.name.localeCompare(second.name)
    })
  }, [products, collectionFilter, sort])

  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>CATALOGUE · LOCAL DEMO</p><h1>Product <em>Management</em></h1><span>Manage product data in this browser session.</span></div><div className="admin-heading-actions"><label className="admin-file-button"><UploadCloud /> Bulk Upload<input type="file" accept=".csv,text/csv" onChange={(event) => { if (event.target.files?.length) onNotice('Bulk CSV import is a frontend preview; files are not imported.') }} /></label><button onClick={onAdd}><Plus /> Add Product</button></div></div>
      <div className="admin-filter-row">
        <div><label>Collection<select value={collectionFilter} onChange={(event) => setCollectionFilter(event.target.value as 'All Collections' | Collection)}><option>All Collections</option>{collections.map((item) => <option key={item}>{item}</option>)}</select></label><label>Sort by<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="name">Name</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option><option value="stock-low">Stock: Low to High</option></select></label></div>
        <div className="admin-product-filter-actions">{query && <button onClick={onSearchClear}>Clear search</button>}<button onClick={onExport}><Download /> Export CSV</button></div>
      </div>
      <div className="admin-product-table">
        <div className="admin-product-table-head"><span>Product</span><span>Collection</span><span>Price</span><span>Stock</span><span>Status</span><span>Actions</span></div>
        {visibleProducts.map((product) => <div className="admin-product-table-row" key={product.id}>
          <div>{product.image ? <img src={product.image} alt={product.name} /> : <div className="admin-image-placeholder"><ImageIcon /></div>}<span><strong>{product.name}</strong><small>SKU-BG-{String(product.id).padStart(4, '0')} · {product.images.length} image{product.images.length === 1 ? '' : 's'}</small></span></div>
          <span>{product.collection}</span><strong>{formatPrice(product.price)}</strong><span>{product.stock}</span><small className={`stock-status ${product.status.toLowerCase().replaceAll(' ', '-')}`}>{product.status}</small>
          <div><button aria-label={`View ${product.name}`} onClick={() => onView(product)}><Eye /></button><button aria-label={`Edit ${product.name}`} onClick={() => onEdit(product)}><Edit3 /></button><button aria-label={`Delete ${product.name}`} onClick={() => onDelete(product.id)}><Trash2 /></button></div>
        </div>)}
        {!visibleProducts.length && <EmptyState title="No matching products" text={query ? 'Try another search or collection filter.' : 'Add a product to get started.'} />}
      </div>
    </div>
  )
}

function InventoryView({ products, onUpdate }: { products: AdminProduct[]; onUpdate: (id: number, stock: number) => void }) {
  const lowStock = products.filter((product) => product.stock > 0 && product.stock <= 10).length
  const outOfStock = products.filter((product) => product.stock === 0).length
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>STOCK CONTROL · LOCAL DEMO</p><h1>Inventory <em>Management</em></h1><span>Adjust quantities locally; changes are not sent to a backend.</span></div><button onClick={() => downloadCsv('baggrabs-inventory-demo.csv', [['Product', 'Collection', 'Stock', 'Status'], ...products.map((product) => [product.name, product.collection, product.stock, product.status])])}><Download /> Stock Report</button></div>
      <div className="admin-inventory-stats"><StatCard title="Total Units" value={String(products.reduce((sum, product) => sum + product.stock, 0))} change="Across local catalogue" icon={<Box />} /><StatCard title="Low Stock" value={String(lowStock)} change="Restock attention" icon={<AlertTriangle />} /><StatCard title="Out of Stock" value={String(outOfStock)} change="Unavailable" icon={<Package />} /></div>
      <div className="admin-product-table"><div className="admin-product-table-head"><span>Product</span><span>Collection</span><span>Available</span><span>Demo Movement</span><span>Update stock</span></div>
        {products.map((product) => <div className="admin-product-table-row" key={product.id}><div>{product.image ? <img src={product.image} alt={product.name} /> : <div className="admin-image-placeholder"><ImageIcon /></div>}<span><strong>{product.name}</strong><small>{product.status}</small></span></div><span>{product.collection}</span><strong>{product.stock}</strong><small>Illustrative only</small><div className="stock-input"><button aria-label={`Decrease ${product.name} stock`} onClick={() => onUpdate(product.id, Math.max(0, product.stock - 1))}>−</button><span>{product.stock}</span><button aria-label={`Increase ${product.name} stock`} onClick={() => onUpdate(product.id, product.stock + 1)}>+</button></div></div>)}
        {!products.length && <EmptyState title="Inventory is empty" text="New products will appear here." />}
      </div>
    </div>
  )
}

function OrdersView({ orders, onUpdateStatus, onExport }: { orders: AdminOrder[]; onUpdateStatus: (id: string, status: AdminOrder['status']) => void; onExport: () => void }) {
  const [filter, setFilter] = useState('All Orders')
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null)
  const filtered = filter === 'All Orders' ? orders : orders.filter((order) => filter === 'Pending' ? order.payment === 'Pending' : order.status === filter)
  const filters = ['All Orders', 'Pending', 'Processing', 'Packed', 'Shipped', 'Delivered']
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>FULFILMENT · SAMPLE ORDERS</p><h1>Order <em>Management</em></h1><span>Status updates are local demo changes.</span></div><button onClick={onExport}><Download /> Export Orders</button></div>
      <div className="admin-order-filters" role="group" aria-label="Filter orders">{filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
      <div className="admin-orders-table">
        {filtered.map((order) => <div className="admin-order-row" key={order.id}><div><strong>{order.id}</strong><span>{order.customer}</span></div><span>{order.date}</span><strong>{formatPrice(order.amount)}</strong><small className={`payment ${order.payment.toLowerCase()}`}>{order.payment}</small><select aria-label={`Update status for ${order.id}`} value={order.status} onChange={(event) => onUpdateStatus(order.id, event.target.value as AdminOrder['status'])}><option>Processing</option><option>Packed</option><option>Shipped</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option></select><button aria-label={`View order ${order.id}`} onClick={() => setSelectedOrder(order)}><Eye /></button></div>)}
        {!filtered.length && <EmptyState title="No matching orders" text="Try another status filter or search term." />}
      </div>
      <AnimatePresence>{selectedOrder && <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />}</AnimatePresence>
    </div>
  )
}

function CustomersView({ customers, onExport }: { customers: AdminCustomer[]; onExport: () => void }) {
  const [selected, setSelected] = useState<AdminCustomer | null>(null)
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>CUSTOMER DIRECTORY · SAMPLE PROFILES</p><h1>Customer <em>Management</em></h1><span>Local demo profiles only; no customer service is connected.</span></div><button onClick={onExport}><Download /> Export Customers</button></div>
      {customers.length ? <div className="admin-customer-grid">{customers.map((customer) => <article key={customer.email}><div>{customer.name.charAt(0)}</div><h3>{customer.name}</h3><p>{customer.collection} customer · {customer.status}</p><div><span><strong>{formatPrice(customer.spend)}</strong><small>Sample lifetime spend</small></span><span><strong>{customer.points.toLocaleString('en-IN')}</strong><small>Demo reward points</small></span></div><button onClick={() => setSelected(customer)}>View Profile</button></article>)}</div> : <EmptyState title="No matching customers" text="Try a different search term." />}
      <AnimatePresence>{selected && <CustomerDetailsModal customer={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </div>
  )
}

function CategoriesView({ products }: { products: AdminProduct[] }) {
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>OFFICIAL COLLECTIONS</p><h1>Category <em>Management</em></h1><span>The catalogue is limited to the four BAGGRABS collections.</span></div></div>
      <div className="admin-category-grid">{collections.map((collection, index) => {
        const categoryProducts = products.filter((product) => product.collection === collection)
        const stock = categoryProducts.reduce((sum, product) => sum + product.stock, 0)
        return <article key={collection}><div><span>0{index + 1}</span><Package /></div><p>COLLECTION</p><h2>{collection}</h2><strong>{categoryProducts.length} products</strong><small>{stock} units · {categoryProducts.filter((product) => product.stock === 0).length} out of stock</small></article>
      })}</div>
      <div className="admin-demo-note"><Check /> Only Sarees, Salwars, Salwar Materials, and Fabrics are available as catalogue categories.</div>
    </div>
  )
}

type Coupon = { code: string; discount: string; details: string; expires: string; active: boolean }
const initialCoupons: Coupon[] = [
  { code: 'BAGGRABS10', discount: '10% off', details: 'Minimum ₹5,000 · Maximum ₹1,500', expires: '31 Mar 2027', active: true },
  { code: 'ROYAL500', discount: '₹500 off', details: 'Minimum ₹8,000', expires: '28 Feb 2027', active: true },
  { code: 'FESTIVE15', discount: '15% off', details: 'Minimum ₹10,000 · Sarees & Salwars', expires: '30 Apr 2027', active: true },
]

function OffersView({ onNotice }: { onNotice: (message: string) => void }) {
  const [offers, setOffers] = useState(initialCoupons)
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState('')
  const [discount, setDiscount] = useState('')
  const [error, setError] = useState('')
  const addOffer = () => {
    const normalized = code.trim().toUpperCase()
    if (!/^[A-Z0-9_-]{4,20}$/.test(normalized)) {
      setError('Use 4–20 letters, numbers, hyphens or underscores for the code.')
      return
    }
    if (!discount.trim()) {
      setError('Add a discount description.')
      return
    }
    if (offers.some((offer) => offer.code === normalized)) {
      setError('That coupon code already exists in this demo.')
      return
    }
    setOffers((current) => [{ code: normalized, discount: discount.trim(), details: 'Local demo offer', expires: 'Not configured', active: false }, ...current])
    onNotice(`${normalized} added as a draft in this browser.`)
    setOpen(false)
    setCode('')
    setDiscount('')
    setError('')
  }
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>PROMOTION ENGINE · LOCAL DEMO</p><h1>Coupons & <em>Offers</em></h1><span>These controls update local demo data only.</span></div><button onClick={() => setOpen(true)}><Plus /> Create Offer</button></div>
      <div className="admin-offers-grid">{offers.map((offer) => <article key={offer.code}><span>COUPON · {offer.active ? 'ACTIVE' : 'DRAFT'}</span><h3>{offer.code}</h3><strong>{offer.discount}</strong><p>{offer.details}</p><small>Valid through {offer.expires}</small><button onClick={() => setOffers((current) => current.map((item) => item.code === offer.code ? { ...item, active: !item.active } : item))}>{offer.active ? 'Pause Coupon' : 'Activate Coupon'}</button></article>)}</div>
      <AnimatePresence>{open && <motion.div className="admin-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}><motion.section className="admin-add-modal" role="dialog" aria-modal="true" aria-labelledby="coupon-dialog-title" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }} onClick={(event) => event.stopPropagation()}><button className="admin-modal-close" aria-label="Close" onClick={() => setOpen(false)}><X /></button><p>LOCAL DEMO</p><h2 id="coupon-dialog-title">Create <em>Coupon</em></h2><label>Coupon code<input value={code} onChange={(event) => setCode(event.target.value)} /></label><label>Discount description<input value={discount} onChange={(event) => setDiscount(event.target.value)} placeholder="e.g. 10% off" /></label>{error && <p className="admin-form-error" role="alert">{error}</p>}<button className="admin-create-button" onClick={addOffer}>Save Draft Coupon</button></motion.section></motion.div>}</AnimatePresence>
    </div>
  )
}

function BogoBundlesView({ onNotice }: { onNotice: (message: string) => void }) {
  const [campaigns, setCampaigns] = useState([
    { title: 'Saree Story Offer', type: 'BOGO', detail: 'Buy 1 eligible saree and receive the lower-priced saree free.', collection: 'Sarees', active: true },
    { title: 'Duo Salwar Edit', type: 'BOGO', detail: 'Buy 1 eligible salwar and receive 50% off the second.', collection: 'Salwars', active: true },
    { title: 'Festive Set', type: 'Bundle', detail: 'Saree + fabric curated bundle. Offer details are a preview.', collection: 'Sarees · Fabrics', active: false },
  ])
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>CAMPAIGNS · LOCAL DEMO</p><h1>BOGO & <em>Bundles</em></h1><span>Campaign toggles affect only this page session.</span></div><button onClick={() => { setCampaigns((current) => [...current, { title: `New Campaign ${current.length + 1}`, type: 'Bundle', detail: 'Draft campaign preview. Configure eligibility before publishing.', collection: 'Choose collections', active: false }]); onNotice('A local draft campaign was added.') }}><Plus /> New Campaign</button></div>
      <div className="admin-offers-grid">{campaigns.map((campaign) => <article key={campaign.title}><span>{campaign.type.toUpperCase()} · {campaign.active ? 'ACTIVE' : 'DRAFT'}</span><h3>{campaign.title}</h3><p>{campaign.detail}</p><small>{campaign.collection}</small><button onClick={() => setCampaigns((current) => current.map((item) => item.title === campaign.title ? { ...item, active: !item.active } : item))}>{campaign.active ? 'Pause Campaign' : 'Activate Draft'}</button></article>)}</div>
    </div>
  )
}

function RewardsView() {
  const transactions = [
    { id: 'RW-001', customer: 'Aanya Mehta', action: 'Purchase rewards', points: '+420', date: '01 Dec 2026' },
    { id: 'RW-002', customer: 'Rhea Kapoor', action: 'Welcome bonus', points: '+180', date: '18 Nov 2026' },
    { id: 'RW-003', customer: 'Priya Shah', action: 'Checkout redemption', points: '−250', date: '05 Nov 2026' },
  ]
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>MEMBERSHIP · SAMPLE FIGURES</p><h1>Rewards <em>Programme</em></h1><span>Illustrative dashboard data; no live loyalty service is connected.</span></div></div>
      <div className="admin-reward-stats"><StatCard title="Reward Liability" value="₹1.84L" change="Sample balance" up icon={<Crown />} /><StatCard title="Active Members" value="3,842" change="Demo profiles" icon={<Users />} /><StatCard title="Redemptions" value="342" change="Sample month" up icon={<Check />} /></div>
      <section className="admin-record-panel"><div className="admin-card-heading"><div><p>RECENT ACTIVITY · MOCK RECORDS</p><h2>Points Ledger</h2></div></div><div className="admin-simple-table"><div className="admin-simple-table-head"><span>Member</span><span>Activity</span><span>Date</span><span>Points</span></div>{transactions.map((entry) => <div key={entry.id}><strong>{entry.customer}</strong><span>{entry.action}</span><span>{entry.date}</span><b>{entry.points}</b></div>)}</div></section>
    </div>
  )
}

function GiftCardsView({ onNotice }: { onNotice: (message: string) => void }) {
  const cards = [
    { code: 'BGGC-CEL5-2F8K-91QM', customer: 'Aanya Mehta', amount: '₹5,000 / ₹5,000', status: 'Active' },
    { code: 'BGGC-FEST-8L2P-44WX', customer: 'Rhea Kapoor', amount: '₹2,000 / ₹750 remaining', status: 'Partially Redeemed' },
    { code: 'BGGC-BDAY-9Q1R-63HY', customer: 'Priya Shah', amount: '₹1,000 / ₹0 remaining', status: 'Fully Redeemed' },
  ]
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>GIFTING · MOCK RECORDS</p><h1>Digital <em>Gift Cards</em></h1><span>Codes and balances below are local demonstration data.</span></div><button onClick={() => onNotice('Gift card issuance is a frontend preview; no real card was created.')}><Plus /> Create Gift Card</button></div>
      <div className="admin-reward-stats"><StatCard title="Active Gift Cards" value="128" change="Sample count" icon={<Gift />} /><StatCard title="Demo Balance" value="₹2.42L" change="Illustrative total" icon={<IndianRupee />} /><StatCard title="Redemptions" value="342" change="Sample month" up icon={<Check />} /></div>
      <div className="admin-gift-table">{cards.map((card) => <div key={card.code}><span>{card.code}</span><strong>{card.customer}</strong><small>{card.amount}</small><b className={`gift-status ${card.status.toLowerCase().replaceAll(' ', '-')}`}>{card.status}</b></div>)}</div>
    </div>
  )
}

function ReviewsView({ onNotice }: { onNotice: (message: string) => void }) {
  const [reviews, setReviews] = useState([
    { id: 'REV-01', title: 'Even more beautiful in person', customer: 'Ananya M.', product: 'Noor Zari Silk Saree', status: 'Awaiting moderation' },
    { id: 'REV-02', title: 'Perfect for the celebration', customer: 'Rhea Kapoor', product: 'Aara Hand-Embroidered Salwar', status: 'Awaiting moderation' },
  ])
  const [sent, setSent] = useState(false)
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>CUSTOMER FEEDBACK · DEMO</p><h1>Reviews & <em>Notifications</em></h1><span>Sample review moderation controls.</span></div></div>
      {reviews.length ? <div className="admin-reviews-list">{reviews.map((review) => <article key={review.id}><div><strong>{review.title}</strong><span aria-label="5 out of 5 stars">★★★★★</span></div><p>{review.customer} · {review.product} · Sample review</p><small className="review-status">{review.status}</small><button onClick={() => { setReviews((current) => current.map((item) => item.id === review.id ? { ...item, status: 'Approved in demo' } : item)); onNotice('Review status updated in this demo.') }}>Approve</button><button onClick={() => { setReviews((current) => current.filter((item) => item.id !== review.id)); onNotice('Review hidden from this local view.') }}>Hide</button></article>)}</div> : <EmptyState title="No reviews to moderate" text="New sample reviews will appear here." />}
      <div className="admin-whatsapp"><MessageCircle /><div><p>WHATSAPP DEMO</p><h3>Order update preview</h3><span>No message is sent. Configure an approved service before production use.</span>{sent && <small role="status">Preview queued locally.</small>}</div><button onClick={() => { setSent(true); onNotice('Notification preview queued locally; nothing was sent.') }}>Preview Update</button></div>
    </div>
  )
}

type MediaPreview = { id: string; name: string; url: string; type: 'image' | 'video' }

function MediaView({ onNotice }: { onNotice: (message: string) => void }) {
  const [previews, setPreviews] = useState<MediaPreview[]>([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const previewsRef = useRef(previews)
  useEffect(() => {
    previewsRef.current = previews
  }, [previews])
  useEffect(() => () => previewsRef.current.forEach((item) => URL.revokeObjectURL(item.url)), [])

  const addFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    const valid = files.filter((file) => file.type.startsWith('image/') || file.type.startsWith('video/'))
    if (valid.length !== files.length) setError('Only image and video files can be previewed.')
    else setError('')
    setPreviews((current) => [...current, ...valid.map((file) => {
      const url = URL.createObjectURL(file)
      return { id: url, name: file.name, url, type: file.type.startsWith('video/') ? 'video' as const : 'image' as const }
    })])
    event.target.value = ''
  }

  const removePreview = (preview: MediaPreview) => {
    URL.revokeObjectURL(preview.url)
    setPreviews((current) => current.filter((item) => item.id !== preview.id))
  }

  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>CAMPAIGN CONTENT · BROWSER PREVIEW</p><h1>Media <em>Library</em></h1><span>Uploads are previews only and are not stored or published.</span></div><button onClick={() => { setMessage('Storefront preview is available in the separate customer app; no media has been published.'); onNotice('Storefront preview is available in the separate customer app; no media has been published.') }}><Eye /> Preview Website</button></div>
      {message && <p className="admin-demo-note">{message}</p>}
      <label className="admin-upload-zone"><UploadCloud /><strong>Upload campaign media</strong><span>Select or drop image and video files to preview</span><input type="file" multiple accept="image/*,video/*" onChange={addFiles} /></label>
      {error && <p className="admin-form-error" role="alert">{error}</p>}
      {previews.length > 0 ? <div className="admin-media-grid">{previews.map((preview) => <article key={preview.id}>{preview.type === 'video' ? <video src={preview.url} controls aria-label={`Preview ${preview.name}`} /> : <img src={preview.url} alt={preview.name} />}<span title={preview.name}>{preview.name}</span><button onClick={() => removePreview(preview)} aria-label={`Remove ${preview.name}`}><Trash2 /></button></article>)}</div> : <EmptyState title="No media selected" text="Choose local files to see temporary previews here." />}
    </div>
  )
}

function ReportsView({ products, orders, onExport }: { products: AdminProduct[]; orders: AdminOrder[]; onExport: () => void }) {
  const byCollection = collections.map((collection) => ({
    collection,
    sampleSales: products.filter((product) => product.collection === collection).reduce((sum, product) => sum + product.price * product.sales, 0),
    count: products.filter((product) => product.collection === collection).length,
  }))
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>BUSINESS INTELLIGENCE · LOCAL DEMO</p><h1>Sales <em>Reports</em></h1><span>Derived from the existing sample catalogue and order list.</span></div><button onClick={onExport}><Download /> Export CSV</button></div>
      <div className="admin-report-grid">
        <article><p>Sample sales by collection</p>{byCollection.map((item) => <strong key={item.collection}>{item.collection} — {formatPrice(item.sampleSales)}</strong>)}</article>
        <article><p>Best selling products · sample counts</p>{[...products].sort((a, b) => b.sales - a.sales).slice(0, 3).map((product) => <strong key={product.id}>{product.name} · {product.sales}</strong>)}</article>
        <article><p>Current local records</p><strong>{orders.length} sample orders</strong><strong>{products.length} catalogue products</strong><strong>{initialCustomers.length} sample customer profiles</strong></article>
      </div>
      <div className="admin-demo-note"><AlertTriangle /> These are mock figures for interface review, not live sales analytics.</div>
    </div>
  )
}

function SettingsView({ onNotice }: { onNotice: (message: string) => void }) {
  const [settings, setSettings] = useState<typeof defaultAdminSettings>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('baggrabs-admin-settings') ?? 'null')
      return saved && typeof saved === 'object' ? { ...defaultAdminSettings, ...saved } : defaultAdminSettings
    } catch (error) {
      console.error('Could not read local admin settings.', error)
      return defaultAdminSettings
    }
  })
  const update = (key: keyof typeof defaultAdminSettings, value: string) => setSettings((current) => ({ ...current, [key]: value }))
  const save = () => {
    try {
      localStorage.setItem('baggrabs-admin-settings', JSON.stringify(settings))
      onNotice('Settings saved in this browser only.')
    } catch (error) {
      console.error('Could not save local admin settings.', error)
      onNotice('Settings could not be saved in this browser.')
    }
  }
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><p>STORE CONFIGURATION · LOCAL DEMO</p><h1>Website <em>Settings</em></h1><span>Saved values remain in this browser; no store service is connected.</span></div><button onClick={save}><Check /> Save Changes</button></div>
      <div className="admin-settings-grid">
        <section><h3>Store Information</h3><label>Store name<input value={settings.storeName} onChange={(event) => update('storeName', event.target.value)} /></label><label>Support email<input type="email" value={settings.supportEmail} onChange={(event) => update('supportEmail', event.target.value)} /></label><label>Phone<input value={settings.phone} onChange={(event) => update('phone', event.target.value)} /></label></section>
        <section><h3>Delivery Settings</h3><label>Free shipping above<input value={settings.freeShipping} onChange={(event) => update('freeShipping', event.target.value)} /></label><label>Standard delivery<input value={settings.standardDelivery} onChange={(event) => update('standardDelivery', event.target.value)} /></label><label>Express delivery<input value={settings.expressDelivery} onChange={(event) => update('expressDelivery', event.target.value)} /></label></section>
      </div>
    </div>
  )
}

export default AdminDashboard

function ProductModal({ product, onClose, onSave }: { product: AdminProduct | null; onClose: () => void; onSave: (draft: ProductDraft) => void }) {
  const [name, setName] = useState(product?.name ?? '')
  const [collection, setCollection] = useState<Collection>(product?.collection ?? 'Sarees')
  const [price, setPrice] = useState(product?.price ?? 0)
  const [stock, setStock] = useState(product?.stock ?? 0)
  const [images, setImages] = useState<string[]>(product?.images ?? (product?.image ? [product.image] : []))
  const [videoUrl, setVideoUrl] = useState('')
  const [formError, setFormError] = useState('')
  const videoUrlRef = useRef('')
  useEffect(() => () => { if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current) }, [])

  const addImages = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    if (!files.length) return
    const readFile = (file: File) => new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error(`Could not read ${file.name}.`))
      reader.onerror = () => reject(reader.error ?? new Error(`Could not read ${file.name}.`))
      reader.readAsDataURL(file)
    })
    Promise.all(files.map(readFile)).then((nextImages) => {
      setImages((current) => [...current, ...nextImages])
      setFormError('')
    }).catch((error: unknown) => {
      console.error('Could not preview product images.', error)
      setFormError('One or more selected images could not be previewed.')
    })
    event.target.value = ''
  }

  const selectVideo = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (videoUrlRef.current) URL.revokeObjectURL(videoUrlRef.current)
    if (!file) {
      videoUrlRef.current = ''
      setVideoUrl('')
      return
    }
    const previewUrl = URL.createObjectURL(file)
    videoUrlRef.current = previewUrl
    setVideoUrl(previewUrl)
  }

  const submit = () => {
    setFormError('')
    if (!name.trim()) return setFormError('Enter a product name.')
    if (!Number.isFinite(price) || price <= 0) return setFormError('Price must be greater than zero.')
    if (!Number.isInteger(stock) || stock < 0) return setFormError('Stock must be a whole number of zero or more.')
    onSave({ name: name.trim(), collection, price, stock, image: images[0] ?? '', images })
  }

  return (
    <motion.div className="admin-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.section className="admin-add-modal admin-product-editor" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title" initial={{ y: 20, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 10, opacity: 0 }} onClick={(event) => event.stopPropagation()}>
        <button className="admin-modal-close" onClick={onClose} aria-label="Close product editor"><X /></button>
        <p>{product ? 'EDIT CATALOGUE ITEM' : 'NEW CATALOGUE ITEM'}</p><h2 id="product-dialog-title">{product ? 'Edit' : 'Add to'} <em>Catalogue</em></h2>
        <label>Product name<input autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter product name" /></label>
        <div className="admin-product-editor-fields"><label>Collection<select value={collection} onChange={(event) => setCollection(event.target.value as Collection)}>{collections.map((item) => <option key={item}>{item}</option>)}</select></label><label>Price (₹)<input type="number" min="1" step="1" value={price} onChange={(event) => setPrice(Number(event.target.value))} /></label><label>Stock units<input type="number" min="0" step="1" value={stock} onChange={(event) => setStock(Number(event.target.value))} /></label></div>
        <label className="admin-editor-upload">Product images<input type="file" multiple accept="image/*" onChange={addImages} /><small>Choose multiple image files for temporary previews.</small></label>
        {images.length > 0 && <div className="admin-image-previews">{images.map((image, index) => <div key={`${image.slice(0, 50)}-${index}`}><img src={image} alt={`Product image preview ${index + 1}`} /><button aria-label={`Remove image ${index + 1}`} onClick={() => setImages((current) => current.filter((_, itemIndex) => itemIndex !== index))}><X /></button></div>)}</div>}
        <label className="admin-editor-upload">Product video preview<input type="file" accept="video/*" onChange={selectVideo} /><small>Video is previewed in this editor and is not uploaded or saved.</small></label>
        {videoUrl && <video className="admin-product-video-preview" src={videoUrl} controls aria-label="Product video preview" />}
        {formError && <p className="admin-form-error" role="alert">{formError}</p>}
        <button className="admin-create-button" onClick={submit}>{product ? 'Save Product' : 'Create Product'}</button>
      </motion.section>
    </motion.div>
  )
}

function ProductDetailsModal({ product, onClose }: { product: AdminProduct; onClose: () => void }) {
  const [imageIndex, setImageIndex] = useState(0)
  const images = product.images.length ? product.images : product.image ? [product.image] : []
  return (
    <motion.div className="admin-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.section className="admin-product-modal admin-product-details" role="dialog" aria-modal="true" aria-labelledby="product-detail-title" initial={{ scale: .97, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ opacity: 0 }} onClick={(event) => event.stopPropagation()}>
        <button className="admin-modal-close" onClick={onClose} aria-label="Close product details"><X /></button>
        {images.length ? <div className="admin-product-gallery"><img src={images[imageIndex]} alt={product.name} />{images.length > 1 && <div>{images.map((image, index) => <button className={imageIndex === index ? 'active' : ''} key={`${image.slice(0, 40)}-${index}`} onClick={() => setImageIndex(index)} aria-label={`Show product image ${index + 1}`}><img src={image} alt="" /></button>)}</div>}</div> : <div className="admin-product-gallery admin-image-placeholder"><ImageIcon /></div>}
        <div><p>{product.collection}</p><h2 id="product-detail-title">{product.name}</h2><strong>{formatPrice(product.price)}</strong><span>{product.stock} units · {product.status}</span><span>{product.rating ? `${product.rating} demo rating` : 'No rating yet'}</span><small>{product.sales} sample sales</small></div>
      </motion.section>
    </motion.div>
  )
}

function OrderDetailsModal({ order, onClose }: { order: AdminOrder; onClose: () => void }) {
  return <motion.div className="admin-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}><motion.section className="admin-add-modal admin-detail-modal" role="dialog" aria-modal="true" aria-labelledby="order-dialog-title" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} onClick={(event) => event.stopPropagation()}><button className="admin-modal-close" onClick={onClose} aria-label="Close order details"><X /></button><p>LOCAL SAMPLE ORDER</p><h2 id="order-dialog-title">{order.id}</h2><dl><div><dt>Customer</dt><dd>{order.customer}</dd></div><div><dt>Order date</dt><dd>{order.date}</dd></div><div><dt>Total</dt><dd>{formatPrice(order.amount)}</dd></div><div><dt>Payment status</dt><dd>{order.payment}</dd></div><div><dt>Fulfilment</dt><dd>{order.status}</dd></div></dl><button className="admin-create-button" onClick={onClose}>Close</button></motion.section></motion.div>
}

function CustomerDetailsModal({ customer, onClose }: { customer: AdminCustomer; onClose: () => void }) {
  return <motion.div className="admin-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}><motion.section className="admin-add-modal admin-detail-modal" role="dialog" aria-modal="true" aria-labelledby="customer-dialog-title" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} onClick={(event) => event.stopPropagation()}><button className="admin-modal-close" onClick={onClose} aria-label="Close customer profile"><X /></button><p>LOCAL SAMPLE PROFILE</p><h2 id="customer-dialog-title">{customer.name}</h2><dl><div><dt>Email</dt><dd>{customer.email}</dd></div><div><dt>Favourite collection</dt><dd>{customer.collection}</dd></div><div><dt>Sample spend</dt><dd>{formatPrice(customer.spend)}</dd></div><div><dt>Demo reward points</dt><dd>{customer.points.toLocaleString('en-IN')}</dd></div></dl><button className="admin-create-button" onClick={onClose}>Close</button></motion.section></motion.div>
}

function ConfirmDialog({ title, description, onCancel, onConfirm }: { title: string; description: string; onCancel: () => void; onConfirm: () => void }) {
  return <motion.div className="admin-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCancel}><motion.section className="admin-add-modal admin-confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" initial={{ y: 14, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ opacity: 0 }} onClick={(event) => event.stopPropagation()}><button className="admin-modal-close" onClick={onCancel} aria-label="Cancel"><X /></button><p>CONFIRM ACTION</p><h2 id="confirm-title">{title}</h2><span>{description}</span><div><button onClick={onCancel}>Keep Product</button><button className="admin-danger-button" onClick={onConfirm}><Trash2 /> Remove Product</button></div></motion.section></motion.div>
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="admin-empty-state"><Package /><strong>{title}</strong><span>{text}</span></div>
}
