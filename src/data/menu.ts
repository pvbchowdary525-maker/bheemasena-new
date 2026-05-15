export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  category: string
  isVeg: boolean
  servingNote?: string
  image: string
}

export const menuCategories = [
  { id: 'veg-starters',     label: 'VEG STARTERS',     veg: true  },
  { id: 'nonveg-starters',  label: 'NON-VEG STARTERS', veg: false },
  { id: 'veg-biryani',      label: 'VEG BIRYANI',      veg: true  },
  { id: 'nonveg-biryani',   label: 'NON-VEG BIRYANI',  veg: false },
  { id: 'mini-biryani',     label: 'MINI BIRYANI',     veg: null  },
  { id: 'breads',           label: 'BREADS',           veg: true  },
  { id: 'veg-curries',      label: 'VEG CURRIES',      veg: true  },
  { id: 'nonveg-curries',   label: 'NON-VEG CURRIES',  veg: false },
]

export const menu: MenuItem[] = [
  // VEG STARTERS
  { id: 'veg-manchuria',     name: 'Veg Manchuria',     description: 'Crispy vegetable dumplings tossed in tangy Indo-Chinese sauce.',     price: 210, category: 'veg-starters', isVeg: true, image: '/images/menu/veg-manchuria.jpg' },
  { id: 'chilli-mushroom',   name: 'Chilli Mushroom',   description: 'Button mushrooms wok-tossed with bell peppers and chilli garlic.',   price: 230, category: 'veg-starters', isVeg: true, image: '/images/menu/chilli-mushroom.jpg' },
  { id: 'crispy-baby-corn',  name: 'Crispy Baby Corn',  description: 'Golden-fried baby corn glazed with pepper and curry leaves.',        price: 230, category: 'veg-starters', isVeg: true, image: '/images/menu/crispy-baby-corn.jpg' },
  { id: 'paneer-65',         name: 'Paneer 65',         description: 'Spiced cottage cheese marinated and deep-fried Madras-style.',       price: 280, category: 'veg-starters', isVeg: true, image: '/images/menu/paneer-65.jpg' },
  { id: 'paneer-majestic',   name: 'Paneer Majestic',   description: 'Paneer cubes coated in royal spice blend and curry leaf fry.',       price: 290, category: 'veg-starters', isVeg: true, image: '/images/menu/paneer-majestic.jpg' },

  // NON-VEG STARTERS
  { id: 'chilli-chicken',    name: 'Chilli Chicken',    description: 'Boneless chicken in classic Indo-Chinese chilli glaze.',             price: 290, category: 'nonveg-starters', isVeg: false, image: '/images/menu/chilli-chicken.jpg' },
  { id: 'chicken-manchuria', name: 'Chicken Manchuria', description: 'Tender chicken in tangy Manchurian sauce with spring onion.',         price: 290, category: 'nonveg-starters', isVeg: false, image: '/images/menu/chicken-manchuria.jpg' },
  { id: 'chicken-65',        name: 'Chicken 65',        description: 'Hyderabad’s legendary fiery red fried chicken.',                      price: 290, category: 'nonveg-starters', isVeg: false, image: '/images/menu/chicken-65.jpg' },
  { id: 'chicken-majestic',  name: 'Chicken Majestic',  description: 'Boneless chicken tossed with green chillies and curry leaves.',      price: 290, category: 'nonveg-starters', isVeg: false, image: '/images/menu/chicken-majestic.jpg' },

  // VEG BIRYANI
  { id: 'special-paneer-biryani',   name: 'Special Paneer Biryani',   description: 'Aged basmati layered with marinated paneer in saffron dum.',  price: 290, category: 'veg-biryani', isVeg: true, servingNote: 'Serves 2', image: '/images/menu/special-paneer-biryani.jpg' },
  { id: 'special-mushroom-biryani', name: 'Special Mushroom Biryani', description: 'Earthy mushrooms slow-cooked under sealed-pot dum.',          price: 290, category: 'veg-biryani', isVeg: true, servingNote: 'Serves 2', image: '/images/menu/special-mushroom-biryani.jpg' },
  { id: 'special-veg-biryani',      name: 'Special Veg Biryani',      description: 'Mixed garden vegetables in fragrant royal masala.',           price: 260, category: 'veg-biryani', isVeg: true, servingNote: 'Serves 2', image: '/images/menu/special-veg-biryani.jpg' },
  { id: 'ulavacharu-biryani',       name: 'Ulavacharu Biryani',       description: 'Andhra horse-gram broth biryani — a Telugu classic.',         price: 270, category: 'veg-biryani', isVeg: true, servingNote: 'Serves 2', image: '/images/menu/ulavacharu-biryani.jpg' },
  { id: 'kaju-biryani',             name: 'Kaju Biryani',             description: 'Whole cashews and basmati in a delicate dum.',                price: 290, category: 'veg-biryani', isVeg: true, servingNote: 'Serves 2', image: '/images/menu/kaju-biryani.jpg' },
  { id: 'special-kaju-biryani',     name: 'Special Kaju Biryani',     description: 'Premium cashew biryani layered with royal masala.',           price: 310, category: 'veg-biryani', isVeg: true, servingNote: 'Serves 2', image: '/images/menu/special-kaju-biryani.jpg' },
  { id: 'biryani-rice',             name: 'Biryani Rice',             description: 'Plain spiced basmati — perfect with any curry.',              price: 180, category: 'veg-biryani', isVeg: true,                          image: '/images/menu/biryani-rice.jpg' },
  { id: 'veg-biryani',              name: 'Veg Biryani',              description: 'Classic vegetable biryani, home-style.',                      price: 240, category: 'veg-biryani', isVeg: true, servingNote: 'Serves 2', image: '/images/menu/veg-biryani.jpg' },

  // NON-VEG BIRYANI
  { id: 'special-egg-biryani',      name: 'Special Egg Biryani',      description: 'Boiled eggs layered with masala-laced basmati.',             price: 280, category: 'nonveg-biryani', isVeg: false, servingNote: 'Serves 2', image: '/images/menu/special-egg-biryani.jpg' },
  { id: 'chicken-dum-biryani',      name: 'Chicken Dum Biryani',      description: 'Hand-marinated chicken sealed under dough, coal-fired dum.',  price: 270, category: 'nonveg-biryani', isVeg: false, servingNote: 'Serves 2', image: '/images/menu/chicken-dum-biryani.jpg' },
  { id: 'kundan-biryani',           name: 'Kundan Biryani',           description: 'The crown jewel — premium dum with whole spices and saffron.', price: 360, category: 'nonveg-biryani', isVeg: false, servingNote: 'Serves 2', image: '/images/menu/kundan-biryani.jpg' },
  { id: 'chicken-fry-biryani',      name: 'Chicken Fry Biryani',      description: 'Andhra-spiced fried chicken tossed through aromatic rice.',   price: 280, category: 'nonveg-biryani', isVeg: false, servingNote: 'Serves 2', image: '/images/menu/chicken-fry-biryani.jpg' },
  { id: 'special-chicken-biryani',  name: 'Special Chicken Biryani',  description: 'Our signature recipe — generous chicken, deep masala.',       price: 300, category: 'nonveg-biryani', isVeg: false, servingNote: 'Serves 2', image: '/images/menu/special-chicken-biryani.jpg' },
  { id: 'joint-biryani',            name: 'Joint Biryani',            description: 'Whole chicken joints layered for maximum flavour.',           price: 310, category: 'nonveg-biryani', isVeg: false, servingNote: 'Serves 2', image: '/images/menu/joint-biryani.jpg' },
  { id: 'chicken-mughlai-biryani',  name: 'Chicken Mughlai Biryani',  description: 'Imperial Mughlai recipe — rich, creamy, perfumed.',           price: 310, category: 'nonveg-biryani', isVeg: false, servingNote: 'Serves 2', image: '/images/menu/chicken-mughlai-biryani.jpg' },
  { id: 'chicken-lollipop-biryani', name: 'Chicken Lollipop Biryani', description: 'Marinated lollipops crowning a dum biryani base.',            price: 330, category: 'nonveg-biryani', isVeg: false, servingNote: 'Serves 2', image: '/images/menu/chicken-lollipop-biryani.jpg' },

  // MINI BIRYANI (Serves 1)
  { id: 'mini-dum-biryani',             name: 'Mini Dum Biryani',             description: 'Single-portion dum biryani.',           price: 170, category: 'mini-biryani', isVeg: false, servingNote: 'Serves 1', image: '/images/menu/mini-dum-biryani.jpg' },
  { id: 'mini-fry-biryani',             name: 'Mini Fry Biryani',             description: 'Single-portion fry biryani.',           price: 180, category: 'mini-biryani', isVeg: false, servingNote: 'Serves 1', image: '/images/menu/mini-fry-biryani.jpg' },
  { id: 'mini-special-chicken-biryani', name: 'Mini Special Chicken Biryani', description: 'Signature special chicken, mini size.', price: 190, category: 'mini-biryani', isVeg: false, servingNote: 'Serves 1', image: '/images/menu/mini-special-chicken-biryani.jpg' },
  { id: 'mini-paneer-biryani',          name: 'Mini Paneer Biryani',          description: 'Single-portion paneer dum.',            price: 190, category: 'mini-biryani', isVeg: true,  servingNote: 'Serves 1', image: '/images/menu/mini-paneer-biryani.jpg' },
  { id: 'mini-mushroom-biryani',        name: 'Mini Mushroom Biryani',        description: 'Single-portion mushroom dum.',          price: 200, category: 'mini-biryani', isVeg: true,  servingNote: 'Serves 1', image: '/images/menu/mini-mushroom-biryani.jpg' },
  { id: 'mini-mughlai-biryani',         name: 'Mini Mughlai Biryani',         description: 'Mughlai magic, single portion.',        price: 200, category: 'mini-biryani', isVeg: false, servingNote: 'Serves 1', image: '/images/menu/mini-mughlai-biryani.jpg' },
  { id: 'mini-boneless-biryani',        name: 'Mini Boneless Biryani',        description: 'Boneless chicken biryani, mini size.',  price: 190, category: 'mini-biryani', isVeg: false, servingNote: 'Serves 1', image: '/images/menu/mini-boneless-biryani.jpg' },
  { id: 'mini-special-biryani',         name: 'Mini Special Biryani',         description: 'The mini version of our signature.',    price: 200, category: 'mini-biryani', isVeg: false, servingNote: 'Serves 1', image: '/images/menu/mini-special-biryani.jpg' },

  // BREADS
  { id: 'butter-naan', name: 'Butter Naan', description: 'Pillowy tandoor naan brushed with ghee.', price: 45, category: 'breads', isVeg: true, image: '/images/menu/butter-naan.jpg' },
  { id: 'roti',        name: 'Roti',        description: 'Whole-wheat tandoor roti.',              price: 25, category: 'breads', isVeg: true, image: '/images/menu/roti.jpg' },

  // VEG CURRIES
  { id: 'paneer-butter-masala',      name: 'Paneer Butter Masala',      description: 'Cottage cheese in silky tomato-cashew gravy.', price: 280, category: 'veg-curries', isVeg: true, image: '/images/menu/paneer-butter-masala.jpg' },
  { id: 'kaju-paneer-butter-masala', name: 'Kaju Paneer Butter Masala', description: 'Paneer + cashews in royal makhani gravy.',     price: 300, category: 'veg-curries', isVeg: true, image: '/images/menu/kaju-paneer-butter-masala.jpg' },

  // NON-VEG CURRIES
  { id: 'egg-burji',      name: 'Egg Burji',      description: 'Spiced scrambled eggs with onion, tomato, green chilli.', price: 190, category: 'nonveg-curries', isVeg: false, image: '/images/menu/egg-burji.jpg' },
  { id: 'butter-chicken', name: 'Butter Chicken', description: 'Tender chicken in classic creamy makhani gravy.',         price: 290, category: 'nonveg-curries', isVeg: false, image: '/images/menu/butter-chicken.jpg' },
  { id: 'chicken-curry',  name: 'Chicken Curry',  description: 'Home-style Andhra chicken curry.',                        price: 270, category: 'nonveg-curries', isVeg: false, image: '/images/menu/chicken-curry.jpg' },
]

// Hero trio — featured on Home
export const heroFeatured = [
  { id: 'kundan-biryani',       tagline: 'THE CROWN JEWEL.' },
  { id: 'joint-biryani',        tagline: 'WHOLE-JOINT FEAST.' },
  { id: 'special-kaju-biryani', tagline: 'ROYAL VEG INDULGENCE.' },
]
