import { useEffect, useMemo, useState } from 'react'
import {
  Search, ShoppingBag, UserRound, Heart, ArrowRight, X,
  Plus, Minus, Trash2, Menu, LogOut, Package, Sparkles,
  ChevronRight, ShieldCheck, Truck, RotateCcw, MapPin,
  ClipboardList, ShoppingCart, CheckCircle2
} from 'lucide-react'
import { api } from './lib/api'
import { useAuth } from './context/AuthContext'
import { useCart } from './context/CartContext'

const money = value => `₹${Number(value || 0).toLocaleString('en-IN')}`

/* ================= HEADER ================= */

function Header({ onAccount, onCart, onWishlist, search, setSearch, count, wishlistCount }) {
  const { user, logout } = useAuth()
  const [menu, setMenu] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#10101b]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="text-2xl font-black tracking-[0.16em]">
            NEXORA<span className="text-violet-400">.</span>
          </span>
          <span className="block text-[9px] tracking-[0.38em] text-gray-400">
            LIVE BEYOND ORDINARY
          </span>
        </button>

        <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
          <a href="#home" className="hover:text-violet-300">Home</a>
          <a href="#collections" className="hover:text-violet-300">Collections</a>
          <a href="#products" className="hover:text-violet-300">Shop</a>
          <a href="#about" className="hover:text-violet-300">About</a>
        </nav>

        <div className="flex items-center gap-2">

          <div className="hidden items-center rounded-full border border-white/15 bg-white/5 px-3 md:flex">
            <Search size={16} className="text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-36 bg-transparent px-2 py-2 text-xs outline-none placeholder:text-gray-500"
            />
          </div>

          <button onClick={onAccount} title="My account and orders" className="rounded-full p-2 hover:bg-white/10">
            <UserRound size={19} />
          </button>

          <button onClick={onWishlist} title="Wishlist" className="relative rounded-full p-2 hover:bg-white/10">
            <Heart size={19} />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-[10px]">
                {wishlistCount}
              </span>
            )}
          </button>

          {user && (
            <button onClick={logout} title="Logout" className="hidden rounded-full p-2 hover:bg-white/10 sm:block">
              <LogOut size={18} />
            </button>
          )}

          <button onClick={onCart} title="Shopping cart" className="relative rounded-full p-2 hover:bg-white/10">
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500 px-1 text-[10px]">
                {count}
              </span>
            )}
          </button>

          <button onClick={() => setMenu(!menu)} className="rounded-full p-2 hover:bg-white/10 md:hidden">
            <Menu size={20} />
          </button>
        </div>
      </div>

      {menu && (
        <div className="border-t border-white/10 bg-[#151522] px-5 py-4 md:hidden">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="mb-4 w-full rounded-xl bg-white/10 p-3 text-sm outline-none"
          />
          <div className="flex flex-col gap-4 text-sm">
            <a href="#home" onClick={() => setMenu(false)}>Home</a>
            <a href="#collections" onClick={() => setMenu(false)}>Collections</a>
            <a href="#products" onClick={() => setMenu(false)}>Shop</a>
            <a href="#about" onClick={() => setMenu(false)}>About</a>
            <button onClick={() => { onWishlist(); setMenu(false) }} className="text-left">My Wishlist</button>
            <button onClick={() => { onAccount(); setMenu(false) }} className="text-left">My Orders</button>
          </div>
        </div>
      )}
    </header>
  )
}

/* ================= AUTHENTICATION ================= */

function AuthModal({ close }) {
  const { login, register } = useAuth()
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)

    try {
      if (mode === 'register') await register(name, email, password)
      await login(email, password)
      close()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4" onClick={close}>
      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#171725] p-8 text-white shadow-2xl" onClick={e => e.stopPropagation()}>
        <button onClick={close} className="absolute right-5 top-5 text-gray-400 hover:text-white"><X /></button>

        <div className="mb-7 text-center">
          <Sparkles className="mx-auto mb-3 text-violet-400" />
          <p className="text-xs tracking-[0.3em] text-violet-300">NEXORA MEMBER ACCESS</p>
          <h2 className="mt-3 text-3xl font-bold">
            {mode === 'login' ? 'Welcome back.' : 'Join the future.'}
          </h2>
          <p className="mt-2 text-sm text-gray-400">Discover a more considered way to shop.</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          {mode === 'register' && (
            <input required value={name} onChange={e => setName(e.target.value)} placeholder="Full name"
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400" />
          )}

          <input required type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400" />

          <input required minLength={6} type="password" value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password (minimum 6 characters)"
            className="w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400" />

          {error && <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}

          <button disabled={busy} className="w-full rounded-xl bg-violet-600 py-3 font-semibold transition hover:bg-violet-500 disabled:opacity-50">
            {busy ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
            <ArrowRight className="ml-2 inline" size={17} />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          {mode === 'login' ? 'New to NEXORA?' : 'Already a member?'}
          <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
            className="ml-2 font-semibold text-violet-300">
            {mode === 'login' ? 'Create account' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}

/* ================= PRODUCT CARD ================= */

function ProductCard({ product, onOpen, onAdd, onBuyNow, liked, onWishlist }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#191927] transition duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-[0_15px_50px_rgba(124,58,237,0.13)]">

      <div className="relative aspect-[4/3] overflow-hidden bg-[#242435]">
        <img
          src={product.image || 'https://placehold.co/600x450/242435/ffffff?text=NEXORA'}
          alt={product.name}
          loading="lazy"
          onError={e => { e.currentTarget.src = 'https://placehold.co/600x450/242435/ffffff?text=NEXORA' }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <button onClick={() => onWishlist(product)}
          title={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white backdrop-blur hover:text-pink-400">
          <Heart size={18} fill={liked ? 'currentColor' : 'none'} className={liked ? 'text-pink-400' : ''} />
        </button>

        <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[10px] text-white backdrop-blur">
          {product.category_name || 'Collection'}
        </span>
      </div>

      <div className="p-4">
        <button onClick={() => onOpen(product)} className="line-clamp-1 text-left font-semibold text-white hover:text-violet-300">
          {product.name}
        </button>

        <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-gray-400">
          {product.description}
        </p>

        <div className="mt-4">
          <p className="text-lg font-bold text-white">{money(product.price)}</p>
          <p className="text-[10px] text-gray-500">
            {Number(product.stock) > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button disabled={Number(product.stock) < 1} onClick={() => onAdd(product)}
            className="rounded-xl border border-violet-400/50 px-2 py-3 text-xs font-semibold text-violet-200 transition hover:bg-violet-600 hover:text-white disabled:opacity-40">
            <ShoppingBag size={14} className="mr-1 inline" /> Add to bag
          </button>

          <button disabled={Number(product.stock) < 1} onClick={() => onBuyNow(product)}
            className="rounded-xl bg-violet-600 px-2 py-3 text-xs font-semibold text-white transition hover:bg-violet-500 disabled:opacity-40">
            Buy now <ArrowRight size={14} className="ml-1 inline" />
          </button>
        </div>
      </div>
    </article>
  )
}

/* ================= PRODUCT DETAILS ================= */

function ProductModal({ product, close, add, buyNow, liked, onWishlist }) {
  if (!product) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4" onClick={close}>
      <div className="grid w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#191927] text-white md:grid-cols-2" onClick={e => e.stopPropagation()}>
        <div className="relative min-h-64 bg-[#252538]">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          <button onClick={close} className="absolute right-4 top-4 rounded-full bg-black/60 p-2"><X /></button>
        </div>

        <div className="flex flex-col justify-center p-7 md:p-9">
          <p className="text-xs uppercase tracking-[0.25em] text-violet-300">{product.category_name}</p>
          <h2 className="mt-3 text-3xl font-bold">{product.name}</h2>
          <p className="mt-4 text-sm leading-7 text-gray-400">{product.description}</p>
          <p className="mt-6 text-2xl font-bold">{money(product.price)}</p>
          <p className="mt-2 text-xs text-gray-500">{product.stock} available</p>

          <button onClick={() => onWishlist(product)} className="mt-5 flex items-center gap-2 text-sm text-pink-300">
            <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
            {liked ? 'Remove from wishlist' : 'Add to wishlist'}
          </button>

          <button disabled={Number(product.stock) < 1} onClick={() => { add(product); close() }}
            className="mt-5 rounded-xl border border-violet-400/50 py-3 font-semibold hover:bg-violet-600 disabled:opacity-40">
            Add to shopping bag
          </button>

          <button disabled={Number(product.stock) < 1} onClick={() => { buyNow(product); close() }}
            className="mt-3 rounded-xl bg-violet-600 py-3 font-semibold hover:bg-violet-500 disabled:opacity-40">
            Buy now <ArrowRight size={17} className="ml-2 inline" />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ================= SHOPPING CART ================= */

function CartPanel({ close, checkout }) {
  const { cart, total, updateQuantity, removeFromCart } = useCart()

  return (
    <div className="fixed inset-0 z-[60] bg-black/70" onClick={close}>
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#151522] text-white" onClick={e => e.stopPropagation()}>

        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div>
            <p className="text-xs tracking-[0.25em] text-violet-300">YOUR SELECTION</p>
            <h2 className="mt-1 text-2xl font-bold">Shopping bag</h2>
          </div>
          <button onClick={close}><X /></button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="py-20 text-center text-gray-400">
              <ShoppingBag className="mx-auto mb-4" size={40} />
              <p>Your bag is waiting for inspiration.</p>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className="flex gap-4 rounded-xl border border-white/10 p-3">
              <img src={item.image} alt={item.name} className="h-24 w-24 rounded-lg object-cover" />

              <div className="min-w-0 flex-1">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm text-violet-300">{money(item.price)}</p>

                <div className="mt-3 flex items-center gap-3">
                  <button onClick={() => updateQuantity(item.id, item.qty - 1)} className="rounded-lg bg-white/10 p-1">
                    <Minus size={14} />
                  </button>
                  <span className="text-sm">{item.qty}</span>
                  <button onClick={() => updateQuantity(item.id, item.qty + 1)}
                    disabled={item.qty >= Number(item.stock)}
                    className="rounded-lg bg-white/10 p-1 disabled:opacity-30">
                    <Plus size={14} />
                  </button>
                  <button onClick={() => removeFromCart(item.id)} className="ml-auto text-red-300">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 p-6">
          <div className="mb-4 flex justify-between">
            <span className="text-gray-400">Subtotal</span>
            <strong className="text-xl">{money(total)}</strong>
          </div>

          <button disabled={!cart.length} onClick={checkout}
            className="w-full rounded-xl bg-violet-600 py-4 font-semibold hover:bg-violet-500 disabled:opacity-40">
            Proceed to checkout <ArrowRight className="ml-2 inline" size={17} />
          </button>
        </div>
      </aside>
    </div>
  )
}

/* ================= CHECKOUT ================= */

function CheckoutModal({ close, done, items, total }) {
  const { user } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')

    try {
      const data = await api('/orders/create.php', {
        method: 'POST',
        body: JSON.stringify({
          name,
          phone,
          address,
          items: items.map(item => ({
            product_id: item.id,
            qty: item.qty
          }))
        })
      })

      if (data.success === false) {
        throw new Error(data.message || 'Unable to place order.')
      }

      if (!data.order_id) {
        throw new Error(data.message || 'The server did not return an order ID. Please check your order records before trying again.')
      }

      done(data.order_id)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4" onClick={close}>
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#191927] p-7 text-white" onClick={e => e.stopPropagation()}>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs tracking-[0.25em] text-violet-300">NEXORA CHECKOUT</p>
            <h2 className="mt-2 text-2xl font-bold">Secure checkout</h2>
          </div>
          <button onClick={close}><X /></button>
        </div>

        <div className="mb-5 max-h-32 space-y-2 overflow-y-auto rounded-xl bg-white/5 p-3">
          {items.map(item => (
            <div key={item.id} className="flex justify-between gap-3 text-sm">
              <span className="text-gray-300">{item.name} × {item.qty}</span>
              <span>{money(Number(item.price) * Number(item.qty))}</span>
            </div>
          ))}
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input required value={name} onChange={e => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400" />

          <input required type="tel" pattern="[0-9+\-\s]{10,15}" value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="Phone number"
            className="w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400" />

          <textarea required value={address} onChange={e => setAddress(e.target.value)}
            placeholder="Complete delivery address" rows={3}
            className="w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-violet-400" />

          <div className="flex justify-between border-t border-white/10 pt-4">
            <span className="text-gray-400">Order total</span>
            <strong className="text-xl">{money(total)}</strong>
          </div>

          {error && <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}

          <button disabled={busy || !items.length}
            className="w-full rounded-xl bg-violet-600 py-3 font-semibold hover:bg-violet-500 disabled:opacity-50">
            {busy ? 'Placing order...' : 'Confirm and place order'}
            {!busy && <CheckCircle2 size={17} className="ml-2 inline" />}
          </button>
        </form>
      </div>
    </div>
  )
}

/* ================= WISHLIST ================= */

function WishlistView({ products, wishlist, toggleWishlist, add, buyNow, close }) {
  const savedProducts = products.filter(p => wishlist.includes(String(p.id)))

  return (
    <section className="min-h-screen bg-[#10101b] px-5 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <button onClick={close} className="mb-8 text-sm text-violet-300">← Back to shop</button>

        <div className="mb-10">
          <p className="text-xs tracking-[0.3em] text-pink-300">YOUR FAVOURITES</p>
          <h1 className="mt-3 text-4xl font-bold">My Wishlist</h1>
          <p className="mt-3 text-sm text-gray-400">All the pieces you love, collected in one place.</p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#191927] px-5 py-16 text-center">
            <Heart size={45} className="mx-auto mb-5 text-pink-300" />
            <h2 className="text-xl font-semibold">Your wishlist is empty.</h2>
            <p className="mt-3 text-sm text-gray-400">Save your favourite products to find them here.</p>
            <button onClick={close} className="mt-6 rounded-xl bg-violet-600 px-7 py-3 font-semibold">
              Explore products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {savedProducts.map(product => (
              <article key={product.id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#191927]">
                <div className="relative aspect-[4/3] bg-[#242435]">
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  <button onClick={() => toggleWishlist(product)}
                    className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-pink-400">
                    <Heart size={18} fill="currentColor" />
                  </button>
                </div>

                <div className="p-4">
                  <p className="font-semibold">{product.name}</p>
                  <p className="mt-2 text-lg font-bold">{money(product.price)}</p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button onClick={() => add(product)}
                      className="rounded-xl border border-violet-400/50 py-3 text-xs font-semibold text-violet-200 hover:bg-violet-600">
                      Add to bag
                    </button>
                    <button onClick={() => buyNow(product)}
                      className="rounded-xl bg-violet-600 py-3 text-xs font-semibold hover:bg-violet-500">
                      Buy now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ================= ORDER HISTORY AND TRACKING ================= */

function OrdersView({ close }) {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState(null)

  async function loadOrders() {
    setLoading(true)
    setError('')

    try {
      const data = await api('/orders/mine.php')
      setOrders(data.orders || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrders()
  }, [])

  const statusColor = status => {
    const value = String(status || '').toLowerCase()

    if (value.includes('deliver')) return 'bg-green-500/15 text-green-300'
    if (value.includes('cancel')) return 'bg-red-500/15 text-red-300'
    if (value.includes('ship') || value.includes('transit')) return 'bg-cyan-500/15 text-cyan-300'

    return 'bg-violet-500/15 text-violet-300'
  }

  return (
    <section className="min-h-screen bg-[#10101b] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">

        <button onClick={close} className="mb-8 text-sm text-violet-300">← Back to shop</button>

        <div className="mb-10">
          <p className="text-xs tracking-[0.3em] text-violet-300">YOUR NEXORA ACCOUNT</p>
          <h1 className="mt-3 text-4xl font-bold">My Account & Orders</h1>
          <p className="mt-3 text-sm text-gray-400">Your account information, purchases and delivery tracking.</p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#191927] p-5">
            <p className="text-xs font-semibold tracking-widest text-violet-300">ACCOUNT DETAILS</p>
            <p className="mt-3 font-semibold">{user?.name || 'NEXORA customer'}</p>
            <p className="mt-1 text-sm text-gray-400">{user?.email || 'Email unavailable'}</p>
            <p className="mt-2 text-xs text-gray-500">Account type: {user?.role || 'customer'}</p>
          </div>
        </div>

        {loading && <p className="py-10 text-center text-gray-400">Loading your orders...</p>}

        {error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-5 text-red-300">
            {error}
            <button onClick={loadOrders} className="ml-3 underline">Retry</button>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#191927] px-5 py-16 text-center">
            <Package size={45} className="mx-auto mb-5 text-violet-300" />
            <h2 className="text-xl font-semibold">No orders yet.</h2>
            <p className="mt-3 text-sm text-gray-400">Your next discovery is waiting.</p>
            <button onClick={close} className="mt-6 rounded-xl bg-violet-600 px-7 py-3 font-semibold">
              Start shopping
            </button>
          </div>
        )}

        <div className="space-y-5">
          {orders.map(order => (
            <article key={order.id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#191927]">

              <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <p className="text-xs text-gray-400">ORDER #{order.id}</p>
                  <p className="mt-2 text-2xl font-bold">{money(order.total)}</p>
                  <p className="mt-2 text-xs text-gray-500">
                    Placed on: {order.created_at || 'Date unavailable'}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <span className={`rounded-full px-4 py-2 text-sm ${statusColor(order.status)}`}>
                    {order.status || 'Order Confirmed'}
                  </span>

                  <button onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                    className="text-sm font-semibold text-violet-300 hover:text-violet-200">
                    {expanded === order.id ? 'Hide tracking' : 'Track order'} <ChevronRight size={15} className="ml-1 inline" />
                  </button>
                </div>
              </div>

              {expanded === order.id && (
                <div className="border-t border-white/10 bg-[#151522] p-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-violet-500/15 p-3 text-violet-300">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <p className="font-semibold">Order tracking</p>
                      <p className="mt-1 text-xs text-gray-400">Order reference: #{order.id}</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-white/10 p-4">
                    <p className="text-xs text-gray-400">CURRENT DELIVERY STATUS</p>
                    <p className="mt-2 font-semibold text-violet-300">{order.status || 'Order Confirmed'}</p>
                    <p className="mt-2 text-xs leading-6 text-gray-500">
                      Your order status will update as the order progresses through delivery.
                    </p>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

/* ================= MAIN APPLICATION ================= */

export default function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('latest')
  const [selected, setSelected] = useState(null)

  const [showAuth, setShowAuth] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [showOrders, setShowOrders] = useState(false)
  const [showWishlist, setShowWishlist] = useState(false)
  const [showHelp, setShowHelp] = useState(false)

  const [checkoutItems, setCheckoutItems] = useState([])
  const [checkoutSource, setCheckoutSource] = useState('cart')

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nexora_wishlist') || '[]').map(String)
    } catch {
      return []
    }
  })

  const [notice, setNotice] = useState('')

  const { user } = useAuth()
  const { addToCart, cart, total, count, clearCart } = useCart()

  /* LOAD PRODUCTS */

  async function loadProducts() {
    setLoading(true)
    setError('')

    try {
      const data = await api('/products/list.php')
      const list = data.products || []

      setProducts(list)

      setCategories([
        ...new Map(
          list.map(p => [
            p.category_id,
            { id: p.category_id, name: p.category_name }
          ])
        ).values()
      ])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  /* SAVE WISHLIST */

  useEffect(() => {
    localStorage.setItem('nexora_wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  /* NOTIFICATIONS */

  function notify(message) {
    setNotice(message)
    window.clearTimeout(window.nexoraNoticeTimer)
    window.nexoraNoticeTimer = window.setTimeout(() => setNotice(''), 3000)
  }

  /* FILTER AND SORT */

  const filtered = useMemo(() => {
    let result = products.filter(p => {
      const term = search.toLowerCase()

      const matchesSearch =
        `${p.name} ${p.description || ''} ${p.category_name || ''}`
          .toLowerCase()
          .includes(term)

      const matchesCategory =
        category === 'all' || String(p.category_id) === String(category)

      return matchesSearch && matchesCategory
    })

    if (sort === 'price_low') result.sort((a, b) => Number(a.price) - Number(b.price))
    if (sort === 'price_high') result.sort((a, b) => Number(b.price) - Number(a.price))
    if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name))

    return result
  }, [products, search, category, sort])

  /* ADD TO CART */

  function add(product) {
    addToCart(product)
    notify(`${product.name} added to your bag`)
  }

  /* WISHLIST */

  function toggleWishlist(product) {
    const id = String(product.id)

    setWishlist(previous => {
      const exists = previous.includes(id)

      notify(exists ? 'Removed from wishlist' : 'Added to wishlist')

      return exists
        ? previous.filter(item => item !== id)
        : [...previous, id]
    })
  }

  /* AUTHENTICATION CHECK */

  function requireLogin(message) {
    if (!user) {
      setShowAuth(true)
      notify(message || 'Please sign in to continue')
      return false
    }

    return true
  }

  /* CHECKOUT FROM CART */

  function startCheckout() {
    if (!cart.length) return

    if (!requireLogin('Sign in to continue to checkout')) return

    setCheckoutItems(cart.map(item => ({ ...item })))
    setCheckoutSource('cart')
    setShowCart(false)
    setShowCheckout(true)
  }

  /* DIRECT BUY NOW */

  function buyNow(product) {
    if (Number(product.stock) < 1) {
      notify('This product is currently out of stock')
      return
    }

    if (!requireLogin('Sign in to buy this product')) return

    setCheckoutItems([{ ...product, qty: 1 }])
    setCheckoutSource('direct')
    setSelected(null)
    setShowWishlist(false)
    setShowCheckout(true)
  }

  /* CHECKOUT TOTAL */

  const checkoutTotal = checkoutItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
    0
  )

  /* SUCCESSFUL ORDER */

  function orderCompleted(id) {
    if (checkoutSource === 'cart') {
      clearCart()
    }

    setShowCheckout(false)
    setCheckoutItems([])
    setCheckoutSource('cart')

    notify(`Order #${id} placed successfully!`)
    loadProducts()
  }

  /* PAGE NAVIGATION */

  if (showOrders) {
    return <OrdersView close={() => setShowOrders(false)} />
  }

  if (showWishlist) {
    return (
      <WishlistView
        products={products}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
        add={add}
        buyNow={buyNow}
        close={() => setShowWishlist(false)}
      />
    )
  }

  /* MAIN PAGE */

  return (
    <div className="min-h-screen bg-[#10101b] text-white">

      <Header
        onAccount={() => user ? setShowOrders(true) : setShowAuth(true)}
        onCart={() => setShowCart(true)}
        onWishlist={() => setShowWishlist(true)}
        search={search}
        setSearch={setSearch}
        count={count}
        wishlistCount={wishlist.length}
      />

      <main>

        {/* HERO SECTION */}

        <section id="home" className="relative overflow-hidden">
          <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-xs text-violet-200">
                <Sparkles size={14} /> A NEW WAY TO EXPERIENCE EVERYDAY
              </span>

              <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
                Designed for <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">what's next.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-8 text-gray-400">
                Discover thoughtfully selected pieces that bring design, comfort and character into your everyday world.
              </p>

              <a href="#products" className="mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-600 px-7 py-4 font-semibold shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 hover:bg-violet-500">
                Explore collection <ArrowRight size={18} />
              </a>

              <div className="mt-12 flex gap-10">
                <div><p className="text-3xl font-bold">24+</p><p className="mt-1 text-xs text-gray-500">Curated products</p></div>
                <div><p className="text-3xl font-bold">7</p><p className="mt-1 text-xs text-gray-500">Design categories</p></div>
                <div><p className="text-3xl font-bold">100%</p><p className="mt-1 text-xs text-gray-500">Thoughtful selection</p></div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-500/30 to-cyan-500/20 blur-2xl" />
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
                alt="Modern interior design"
                className="relative h-[360px] w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl md:h-[490px]" />

              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-white/10 bg-[#1b1b2a]/90 p-5 shadow-xl backdrop-blur">
                <p className="text-xs text-violet-300">THE NEXORA EDIT</p>
                <p className="mt-1 text-lg font-semibold">Make space for better.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}

        <section className="border-y border-white/10 bg-[#151522]">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-7 sm:grid-cols-3">
            <div className="flex items-center gap-4">
              <Truck className="text-violet-300" />
              <div><p className="font-semibold">Thoughtful delivery</p><p className="text-xs text-gray-500">Carefully handled orders</p></div>
            </div>
            <div className="flex items-center gap-4">
              <ShieldCheck className="text-violet-300" />
              <div><p className="font-semibold">Secure checkout</p><p className="text-xs text-gray-500">Protected account access</p></div>
            </div>
            <div className="flex items-center gap-4">
              <RotateCcw className="text-violet-300" />
              <div><p className="font-semibold">Customer support</p><p className="text-xs text-gray-500">Here for your experience</p></div>
            </div>
          </div>
        </section>

        {/* COLLECTIONS */}

        <section id="collections" className="mx-auto max-w-7xl px-5 py-20">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.3em] text-violet-300">EXPLORE BY STYLE</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Find your collection.</h2>
            </div>
            <a href="#products" className="text-sm text-violet-300">
              View all products <ArrowRight className="ml-1 inline" size={16} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {categories.map((c, i) => (
              <button key={c.id}
                onClick={() => {
                  setCategory(String(c.id))
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group rounded-2xl border border-white/10 bg-gradient-to-br from-[#25243a] to-[#171725] p-5 text-left transition hover:border-violet-400/60 hover:from-violet-950/60">
                <span className="text-xs text-violet-300">0{i + 1}</span>
                <p className="mt-5 text-lg font-semibold">{c.name}</p>
                <p className="mt-2 text-xs text-gray-500">Explore collection <ChevronRight className="inline" size={14} /></p>
              </button>
            ))}
          </div>
        </section>

        {/* PRODUCTS */}

        <section id="products" className="border-y border-white/10 bg-[#151522] px-5 py-20">
          <div className="mx-auto max-w-7xl">

            <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-xs tracking-[0.3em] text-violet-300">THE COLLECTION</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">Objects of intention.</h2>
                <p className="mt-2 text-sm text-gray-500">Discover pieces selected for the way you live.</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 md:hidden">
                  <Search size={16} />
                  <input value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Search..." className="w-32 bg-transparent py-2 text-sm outline-none" />
                </div>

                <select value={sort} onChange={e => setSort(e.target.value)}
                  className="rounded-xl border border-white/10 bg-[#202032] px-4 py-3 text-sm outline-none">
                  <option value="latest">Latest</option>
                  <option value="price_low">Price: low to high</option>
                  <option value="price_high">Price: high to low</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>

            <div className="mb-8 flex flex-wrap gap-2">
              <button onClick={() => setCategory('all')}
                className={`rounded-full px-5 py-2 text-xs ${category === 'all' ? 'bg-violet-600 text-white' : 'border border-white/10 text-gray-400 hover:border-violet-400'}`}>
                All products
              </button>

              {categories.map(c => (
                <button key={c.id} onClick={() => setCategory(String(c.id))}
                  className={`rounded-full px-5 py-2 text-xs ${String(category) === String(c.id) ? 'bg-violet-600 text-white' : 'border border-white/10 text-gray-400 hover:border-violet-400'}`}>
                  {c.name}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[1, 2, 3, 4].map(n => <div key={n} className="h-72 animate-pulse rounded-2xl bg-white/5" />)}
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-8 text-center">
                <p className="text-red-300">{error}</p>
                <button onClick={loadProducts} className="mt-4 rounded-lg bg-violet-600 px-5 py-2">Retry</button>
              </div>
            ) : filtered.length === 0 ? (
              <p className="rounded-2xl border border-white/10 p-12 text-center text-gray-400">
                No products match your search.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={setSelected}
                    onAdd={add}
                    onBuyNow={buyNow}
                    liked={wishlist.includes(String(product.id))}
                    onWishlist={toggleWishlist}
                  />
                ))}
              </div>
            )}

          </div>
        </section>

        {/* ABOUT */}

        <section id="about" className="mx-auto max-w-7xl px-5 py-24 text-center">
          <p className="text-xs tracking-[0.35em] text-violet-300">THE NEXORA PHILOSOPHY</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Better spaces begin with <span className="text-violet-300">better choices.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-400">
            NEXORA brings together considered design and everyday functionality. Explore a collection where every detail has a purpose and every choice helps shape your space.
          </p>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="border-t border-white/10 bg-[#0c0c15] px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-2xl font-black tracking-widest">NEXORA<span className="text-violet-400">.</span></p>
            <p className="mt-2 text-xs text-gray-500">Live beyond ordinary.</p>
          </div>

          <p className="text-xs text-gray-500">© 2026 NEXORA. All rights reserved.</p>

          <div className="flex flex-wrap gap-5">
            <button onClick={() => setShowWishlist(true)} className="text-sm text-violet-300">Wishlist</button>
            <button onClick={() => user ? setShowOrders(true) : setShowAuth(true)} className="text-sm text-violet-300">My Account / Orders</button>
            <button onClick={() => setShowHelp(true)} className="text-sm text-violet-300">Help Centre</button>
          </div>
        </div>
      </footer>

      {/* MODALS */}

      {selected && (
        <ProductModal
          product={selected}
          close={() => setSelected(null)}
          add={add}
          buyNow={buyNow}
          liked={wishlist.includes(String(selected.id))}
          onWishlist={toggleWishlist}
        />
      )}

      {showAuth && <AuthModal close={() => setShowAuth(false)} />}
      {showHelp && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4" onClick={() => setShowHelp(false)}>
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#191927] p-7 text-white" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div><p className="text-xs tracking-[0.25em] text-violet-300">NEXORA SUPPORT</p><h2 className="mt-2 text-2xl font-bold">Help Centre</h2></div>
              <button onClick={() => setShowHelp(false)} aria-label="Close help centre"><X /></button>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-6 text-gray-300">
              <div><p className="font-semibold text-white">How do I place an order?</p><p>Add products to your bag or choose Buy now, sign in, then complete the delivery form.</p></div>
              <div><p className="font-semibold text-white">Where can I track my order?</p><p>Open My Account / Orders and select Track order on a purchase to see its latest status.</p></div>
              <div><p className="font-semibold text-white">How do I save products?</p><p>Select the heart icon on any product. Your wishlist is saved in this browser.</p></div>
              <div><p className="font-semibold text-white">Need more help?</p><p>Contact the store administrator using the contact details supplied by your store owner.</p></div>
            </div>
            <button onClick={() => setShowHelp(false)} className="mt-7 w-full rounded-xl bg-violet-600 py-3 font-semibold">Close</button>
          </div>
        </div>
      )}

      {showCart && <CartPanel close={() => setShowCart(false)} checkout={startCheckout} />}

      {showCheckout && (
        <CheckoutModal
          close={() => setShowCheckout(false)}
          done={orderCompleted}
          items={checkoutItems}
          total={checkoutTotal}
        />
      )}

      {/* NOTIFICATION */}

      {notice && (
        <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-xl border border-violet-300/20 bg-[#25243a] px-6 py-3 text-sm text-white shadow-xl">
          {notice}
        </div>
      )}

    </div>
  )
}