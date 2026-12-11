const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
const DEMO_KEYS = {
  users: 'nexora_demo_users',
  orders: 'nexora_demo_orders',
}
const seedProducts = [
  {id:1,category_id:2,category_name:'Furniture',name:'Forma Lounge Chair',description:'A sculptural lounge chair designed for comfort and contemporary interiors.',price:12999,stock:15,image:'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900'},
  {id:2,category_id:2,category_name:'Furniture',name:'Nordic Side Table',description:'A minimal side table with a warm natural finish.',price:5499,stock:20,image:'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900'},
  {id:3,category_id:2,category_name:'Furniture',name:'Sculpted Accent Chair',description:'A refined accent chair that brings character to any living space.',price:8999,stock:12,image:'https://images.unsplash.com/photo-1598300053653-3c6f4b9f7a4b?w=900'},
  {id:4,category_id:3,category_name:'Lighting',name:'Halo Pendant Light',description:'A contemporary pendant light for warm, atmospheric interiors.',price:4299,stock:18,image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900'},
  {id:5,category_id:3,category_name:'Lighting',name:'Arc Table Lamp',description:'A modern table lamp with a soft ambient glow.',price:3199,stock:25,image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900'},
  {id:6,category_id:4,category_name:'Decor',name:'Abstract Ceramic Vase',description:'A decorative vase for considered spaces.',price:1899,stock:30,image:'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900'},
  {id:7,category_id:4,category_name:'Decor',name:'Minimalist Wall Art',description:'A neutral-toned art piece that adds a subtle focal point.',price:2499,stock:14,image:'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900'},
  {id:8,category_id:6,category_name:'Kitchen',name:'Stoneware Dinner Set',description:'A timeless stoneware set for everyday dining.',price:3599,stock:16,image:'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900'},
  {id:9,category_id:6,category_name:'Kitchen',name:'Artisan Serving Bowl',description:'A versatile serving bowl with a clean, understated design.',price:1499,stock:22,image:'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=900'},
  {id:10,category_id:7,category_name:'Textiles',name:'Linen Cushion Cover',description:'A soft-textured cushion cover in a versatile neutral shade.',price:899,stock:40,image:'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=900'},
  {id:11,category_id:7,category_name:'Textiles',name:'Woven Throw Blanket',description:'A comfortable woven throw for relaxed living spaces.',price:2199,stock:20,image:'https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=900'},
  {id:12,category_id:5,category_name:'Workspace',name:'Studio Desk Organizer',description:'A practical organizer to keep your workspace clean and composed.',price:1299,stock:35,image:'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900'},
]
const read = (key, fallback=[]) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))
const currentUser = () => {
  try { return JSON.parse(localStorage.getItem('nexora_user') || 'null') } catch { return null }
}
function demoRequest(path, options={}) {
  const body = options.body ? JSON.parse(options.body) : {}
  if (path.includes('/products/list.php')) return {success:true,products:seedProducts,categories:[...new Map(seedProducts.map(p=>[p.category_id,{id:p.category_id,name:p.category_name}])).values()]}
  if (path.includes('/products/get.php')) return {success:true,product:seedProducts.find(p=>p.id===Number(new URLSearchParams(path.split('?')[1]).get('id')))}
  if (path.includes('/auth/register.php')) {
    const users=read(DEMO_KEYS.users,[])
    if(users.some(u=>u.email.toLowerCase()===String(body.email).toLowerCase())) throw new Error('An account with this email already exists.')
    if(!body.name || !body.email || String(body.password||'').length<6) throw new Error('Enter your name, a valid email and a password with at least 6 characters.')
    users.push({id:Date.now(),name:body.name,email:body.email,password:body.password,role:'user'})
    write(DEMO_KEYS.users,users)
    return {success:true,message:'Account created. Please sign in.'}
  }
  if (path.includes('/auth/login.php')) {
    const users=read(DEMO_KEYS.users,[])
    const user=users.find(u=>u.email.toLowerCase()===String(body.email||'').toLowerCase() && u.password===body.password)
    if(!user) throw new Error('Email or password is incorrect. If this is your first visit, create an account first.')
    const safeUser={id:user.id,name:user.name,email:user.email,role:user.role}
    return {success:true,token:`demo-${user.id}-${Date.now()}`,user:safeUser}
  }
  if (path.includes('/orders/create.php')) {
    const user=currentUser()
    if(!user) throw new Error('Please sign in before placing an order.')
    const products=seedProducts
    const items=(body.items||[]).map(item=>{
      const p=products.find(x=>x.id===Number(item.product_id))
      if(!p || Number(item.qty)<1 || Number(item.qty)>p.stock) throw new Error('One or more products are unavailable in the requested quantity.')
      return {product_id:p.id,name:p.name,qty:Number(item.qty),price:p.price,image:p.image}
    })
    if(!items.length) throw new Error('Your order is empty.')
    const order={id:Date.now(),user_id:user.id,total:items.reduce((sum,x)=>sum+x.price*x.qty,0),status:'Pending',name:body.name,phone:body.phone,address:body.address,items,created_at:new Date().toLocaleString('en-IN')}
    const orders=read(DEMO_KEYS.orders,[]);orders.unshift(order);write(DEMO_KEYS.orders,orders)
    return {success:true,order_id:order.id,order}
  }
  if (path.includes('/orders/mine.php')) {
    const user=currentUser()
    return {success:true,orders:read(DEMO_KEYS.orders,[]).filter(o=>String(o.user_id)===String(user?.id))}
  }
  throw new Error('This feature needs the PHP API. Configure VITE_API_BASE_URL to connect your hosted backend.')
}
export async function api(path, options={}) {
  if (!API_BASE) return demoRequest(path,options)
  const token=localStorage.getItem('nexora_token')
  const headers={...(options.body instanceof FormData?{}:{'Content-Type':'application/json'}),...(token?{Authorization:`Bearer ${token}`}:{ }),...options.headers}
  let response
  try {
    response=await fetch(`${API_BASE}${path}`,{...options,headers})
  } catch {
    return demoRequest(path,options)
  }
  const data=await response.json().catch(()=>({}))
  if(!response.ok || data.success===false) throw new Error(data.error||data.message||`Request failed (${response.status})`)
  return data
}
export {API_BASE}
