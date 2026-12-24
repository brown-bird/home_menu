// ── Feature flags ──────────────────────────────────────────────────────────
const CLICKABLE_CARDS = true; // set false to disable recipe detail views

// ── Menu sections ──────────────────────────────────────────────────────────
// Sections and filter buttons appear in this order. Each dish's `category` is
// one of these ids; sections with no visible dishes are left out.
const SECTIONS = [
  { id: 'southern', label: 'Southern & Cajun' },
  { id: 'spanish',  label: 'Spanish Table' },
  { id: 'mexican',  label: 'Mexican Night' },
  { id: 'pasta',    label: 'Pasta & Pizza' },
  { id: 'asian',    label: 'Asian-Inspired' },
  { id: 'american', label: 'American Comfort' },
  { id: 'fresh',    label: 'Fresh & Light' },
  { id: 'sides',    label: 'Sides' },
];

// ── Dish data ──────────────────────────────────────────────────────────────
// Dishes with `image: null` are hidden from the menu and tracked in INCOMPLETE.md.
// To add a photo (and show the dish): set image to the file path, e.g. "assets/images/web/med-chicken.jpg"
// To add real recipe data: add `ingredients` and `steps` arrays to a dish object.
const dishes = [
  // ── Mains ──
  { category: 'fresh', name: 'Mediterranean Chicken Plate', image: 'assets/images/web/med-chicken-plate.jpeg',
    desc: 'Grilled herb chicken over a potato bowl with Greek salad, olives, and tzatziki. Our most-requested weeknight dinner.' },
  { category: 'asian', name: 'Asian Steak with Rice Noodles & Sweet Chili Sauce', image: 'assets/images/web/asian-steak-rice-noodles.jpeg',
    desc: 'Thinly sliced steak over cold rice noodles with crisp vegetables and a tangy sweet chili drizzle.' },
  { category: 'pasta', name: "Evelyn's Favorite Pasta", image: 'assets/images/web/evelyns-pasta.jpeg',
    desc: 'The pasta Evelyn asks for every time. A family classic with a sauce that gets better the longer it simmers.' },
  { category: 'fresh', name: 'Super Chicken Salad', image: 'assets/images/web/super-chicken-salad.JPG',
    desc: 'A hearty grilled chicken salad loaded with fresh vegetables and house dressing. Clean, filling, and endlessly satisfying.' },
  { category: 'southern', name: 'Jambalaya', image: 'assets/images/web/jambalaya.jpeg',
    desc: 'A rich, smoky one-pot of sausage, shrimp, rice, and the holy trinity. Louisiana comfort in a bowl.' },
  { category: 'pasta', name: 'Detroit Style Pizza', image: null,
    desc: 'Thick, square, and unapologetically crispy on the bottom. Loaded with toppings and baked in a well-oiled pan.' },
  { category: 'american', name: 'Burger Steaks with Baked Potato & Coleslaw', image: 'assets/images/web/burger-steaks-b-potato-coleslaw.jpeg',
    desc: 'Thick, pan-seared burger steaks with a loaded baked potato and crisp homemade coleslaw. A weekend staple.' },
  { category: 'southern', name: 'Veggie Chili & Cornbread', image: 'assets/images/web/veggie-chilli.jpeg',
    desc: 'Hearty, spiced vegetable chili served alongside golden skillet cornbread. Perfect for a cold evening.' },
  { category: 'american', name: "Pork Chops with Mac n' Cheese & Broccoli", image: 'assets/images/web/pork-chops-mac.jpeg',
    desc: 'Pan-seared pork chops with creamy macaroni and cheese and steamed broccoli. Simple and satisfying.' },
  { category: 'american', name: 'Fried Shrimp, Baked Potato & Coleslaw', image: 'assets/images/web/fried-shrimp-bpotato-coleslaw.JPG',
    desc: 'Crispy golden shrimp alongside a loaded baked potato and creamy homemade coleslaw.' },
  { category: 'mexican', name: 'Steak Fajitas', image: null,
    desc: 'Sizzling marinated skirt steak with peppers and onions, served with warm tortillas, rice, and beans.' },
  { category: 'mexican', name: 'Chicken Fajitas', image: null,
    desc: 'Juicy marinated chicken strips with peppers and onions, served with rice, beans, and all the fixings.' },
  { category: 'fresh', name: 'Chicken Caesar Wraps', image: null,
    desc: 'Grilled chicken, crisp romaine, and parmesan wrapped in a toasted flour tortilla. Quick and always good.' },
  { category: 'american', name: 'Zuppa Toscana', image: null,
    desc: 'A creamy, spiced Italian soup with sausage, kale, and potatoes. Served with warm bread.' },
  { category: 'mexican', name: 'Jalapeño Salsa Grilled Steak with Rice', image: null,
    desc: 'Grilled steak served over white rice with a bright, smoky jalapeño salsa.' },
  { category: 'mexican', name: 'Carne Asada Fries', image: 'assets/images/web/carne-asada-fries.jpeg',
    desc: 'A California classic — crispy fries topped with grilled carne asada, cheese, guacamole, and sour cream.' },
  { category: 'american', name: 'Minestrone Soup & Grilled Cheese', image: null,
    desc: 'A thick, vegetable-packed Italian minestrone alongside a perfectly golden grilled cheese sandwich.' },
  { category: 'fresh', name: 'Super Steak Salad', image: 'assets/images/web/super-steak-salad.jpeg',
    desc: 'Sliced grilled steak over a generous salad with bold toppings and a tangy dressing.' },
  { category: 'pasta', name: 'NY Style Pizza', image: 'assets/images/web/pizza.jpeg',
    desc: 'New York-style pizza with a thin, foldable crust. Classic pepperoni and sausage, or whatever the night calls for.' },
  { category: 'spanish', name: 'Veggie Fideua', image: 'assets/images/web/fideaua-brocolli-roasted-potatoes.jpeg',
    desc: 'A Spanish noodle dish cooked like paella, packed with vegetables and finished in the oven.' },
  { category: 'pasta', name: 'Broccoli Spaghetti', image: 'assets/images/web/broccoli-spaghetti.JPG',
    desc: 'Simple, garlicky spaghetti tossed with roasted broccoli and parmesan. A quick weeknight win.' },
  { category: 'pasta', name: 'Veggie Spaghetti', image: 'assets/images/web/veggie-spaghetti.JPG',
    desc: 'Spaghetti with green zucchini, red bell peppers, and white onions.' },
  { category: 'pasta', name: 'Spaghetti & Meatballs with Caesar Salad', image: null,
    desc: 'Classic Sunday spaghetti with hand-rolled meatballs and a caesar salad alongside.' },
  { category: 'spanish', name: 'Arroz Caldoso', image: 'assets/images/web/arroz-caldoso.JPG',
    desc: 'A Spanish soupy rice dish — somewhere between paella and risotto, deeply savory and warming.' },
  { category: 'american', name: 'Broccoli Cheddar Soup', image: null,
    desc: 'A thick, velvety soup loaded with broccoli and sharp cheddar.' },
  { category: 'american', name: 'Black Bean Patties over Rice with Tuna Mac & Broccoli', image: 'assets/images/web/black-bean-patties-rice-tuna-mac-broccoli.JPG',
    desc: 'House-made black bean patties over rice, with creamy tuna macaroni salad and broccoli.' },
  { category: 'american', name: 'Black Bean Burgers with Tuna Mac', image: 'assets/images/web/black-bean-burgers-tuna-mac.jpeg',
    desc: 'House-made black bean burgers on homemade buns, with tuna macaroni salad and potato chips.' },
  { category: 'american', name: 'Black Bean Patties over Rice with Deviled Eggs & Broccoli', image: 'assets/images/web/black-bean-patties-rice-deviled-eggs-broccoli.JPG',
    desc: 'Seasoned black bean patties over rice with steamed broccoli and classic deviled eggs on the side.' },
  { category: 'pasta', name: 'Grilled Chicken Alfredo & Broccoli', image: null,
    desc: 'Fettuccine Alfredo with grilled chicken and broccoli florets.' },
  { category: 'pasta', name: 'Steak & Alfredo with Steamed Veggies', image: 'assets/images/web/steak-alfredo-steamed-veggies.jpeg',
    desc: 'Seared steak alongside creamy alfredo pasta with steamed broccoli and carrots.' },
  { category: 'fresh', name: 'Tuscan Chicken with Saffron Rice & Cucumber Salad', image: 'assets/images/web/tuscan-chicken-safron-rice-cuc-salad.jpeg',
    desc: 'Golden chicken in a creamy Tuscan sauce, with saffron rice and a cucumber, tomato, and red onion salad.' },
  { category: 'asian', name: 'Katsu Chicken, Spinach & Rice', image: null,
    desc: 'Crispy panko-breaded chicken cutlet over white rice with wilted sesame spinach.' },
  { category: 'american', name: 'Five Guys Burgers & Fries', image: null,
    desc: 'Indulgent, loaded burgers with hand-cut or curly fries. A treat night.' },
  { category: 'american', name: 'Roast Beef, Mashed Potatoes & Green Beans', image: null,
    desc: 'A Sunday roast done right — tender beef, silky mash, and buttered green beans.' },
  { category: 'american', name: 'Steak à Poivre, Garlic Roasted Potatoes & Caprese', image: null,
    desc: 'A pepper-crusted steak with a brandy cream sauce, alongside crispy potatoes and a fresh caprese salad.' },
  { category: 'mexican', name: 'Grilled Shrimp Tacos with Mango Salsa', image: null,
    desc: 'Charred shrimp tacos with a sweet mango salsa, black beans, and cilantro lime rice.' },
  { category: 'pasta', name: 'That Crab Pasta', image: null,
    desc: 'A rich, indulgent pasta with crab meat and a light cream sauce. A special occasion dish.' },
  { category: 'pasta', name: 'Swedish Meatballs over Pasta', image: 'assets/images/web/swedish-meatballs-cobb-salad.jpeg',
    desc: 'Tender, creamy Swedish meatballs served over pasta with a caesar salad on the side.' },
  { category: 'pasta', name: 'Clam Chowder Pasta', image: 'assets/images/web/clam-chowder-pasta.jpeg',
    desc: 'Pasta shells in a creamy clam chowder sauce, topped with crispy bacon, parmesan, and fresh parsley.' },
  { category: 'mexican', name: 'Veggie Tostadas', image: null,
    desc: 'Crispy corn tostadas with seasoned beans, fresh vegetables, and a tangy crema.' },
  { category: 'fresh', name: 'Grilled Fish, Mashed Potatoes & Green Beans', image: 'assets/images/web/grilled-fish-mashed-potatoes-greenbeans.JPG',
    desc: 'Simply grilled fish over creamy mashed potatoes with buttered green beans.' },
  { category: 'fresh', name: 'Grilled Fish with Jamaican Cabbage & Baked Potato', image: 'assets/images/web/grilled-fish-jamaican-cabbage.jpeg',
    desc: 'Seasoned grilled fish alongside boldly spiced Jamaican-style cabbage and a loaded baked potato.' },
  { category: 'american', name: "Fried Chicken Strips, Mac n' Cheese & Broccoli", image: null,
    desc: 'Crispy fried chicken strips alongside classic mac and cheese and steamed broccoli.' },
  { category: 'mexican', name: 'Papas Tacos, Rice & Beans', image: 'assets/images/web/tacos-de-papa.jpeg',
    desc: 'Crispy potato tacos with salsa and cream, served with rice and beans. A family favorite.' },
  { category: 'fresh', name: 'Grilled Chicken Carb Bowl', image: 'assets/images/web/chicken-carb-bowl.jpeg',
    desc: 'Grilled chicken over a hearty base of roasted potatoes, corn, and rice.' },
  { category: 'asian', name: 'Chicken & Broccoli Ramen', image: null,
    desc: 'Rich ramen broth with chicken, broccoli, soft-boiled egg, and noodles.' },
  { category: 'american', name: 'Farmers Platter', image: null,
    desc: 'A generous spread of seasonal vegetables, meats, and sides. The everything plate.' },
  { category: 'southern', name: 'Fried Catfish & Cornbread', image: 'assets/images/web/fried-catfish-cornbread.JPG',
    desc: 'Crispy cornmeal-crusted catfish alongside a golden wedge of skillet cornbread. Southern comfort at its best.' },
  { category: 'american', name: "Crab Cakes with Mac n' Cheese", image: 'assets/images/web/crab-cakes-mac.JPG',
    desc: 'Pan-seared crab cakes with a crispy crust alongside creamy macaroni and cheese.' },
  { category: 'american', name: 'Fish & Chips', image: 'assets/images/web/fish-n-chips.JPG',
    desc: 'Beer-battered fish and thick-cut chips. A classic done right.' },
  { category: 'spanish', name: 'Arroz al Horno', image: 'assets/images/web/arroz-al-horno.JPG',
    desc: 'A Spanish baked rice dish with sausage, chickpeas, and tomato — crusty on top, tender underneath.' },
  { category: 'spanish', name: 'Arroz al Horno with Scallops', image: 'assets/images/web/arroz-al-horno-scallops.JPG',
    desc: 'The Spanish baked rice, elevated with seared scallops on top. A special occasion version.' },
  { category: 'american', name: "Fried Halibut, Mac n' Cheese & Broccoli", image: 'assets/images/web/fried-halibut-mac-brocolli.JPG',
    desc: 'Crispy fried halibut alongside creamy mac and cheese and steamed broccoli.' },
  { category: 'american', name: 'Black Bean Patties over Rice with Mac & Brussels Sprouts', image: 'assets/images/web/black-bean-patties-rice-mac-sprouts.JPG',
    desc: 'Seasoned black bean patties over rice, with creamy mac and cheese and roasted brussels sprouts.' },
  { category: 'american', name: 'Black Bean Patties over Rice with Asparagus & Mac', image: 'assets/images/web/black-bean-patties-rice-asparagus-mac.jpeg',
    desc: 'House-made black bean patties over rice with roasted asparagus and a side of mac and cheese.' },
  { category: 'american', name: 'Fried Shrimp, Mashed Potatoes & Broccoli', image: 'assets/images/web/fried-shrimp-mashed-p-brocolli.JPG',
    desc: 'Crispy golden fried shrimp alongside creamy mashed potatoes and steamed broccoli.' },
  { category: 'spanish', name: 'Veggie Fideuà with Roasted Potatoes', image: 'assets/images/web/veggie-fideuau-roasted-pots.JPG',
    desc: 'Another round of the Spanish noodle classic, paired with crispy roasted potatoes instead of broccoli.' },
  { category: 'american', name: 'German Sausage & Cabbage Plate', image: 'assets/images/web/sausage-cabbage-german-plate.jpeg',
    desc: 'Browned sausage with cabbage, carrots, and peppers, served with rice, black beans, and a soft pretzel.' },
  { category: 'american', name: 'Tuna Sandwich', image: 'assets/images/web/tuna-sandwhich.JPG',
    desc: 'A good old-fashioned tuna salad sandwich. Simple, satisfying, and better than it has any right to be.' },
  { category: 'pasta', name: 'Broccoli Spaghetti with Garlic Shrimp', image: 'assets/images/web/broccoli-spaghetti-garlic-shrimp.jpeg',
    desc: 'Garlicky spaghetti with roasted broccoli, finished with pan-seared shrimp.' },
  { category: 'american', name: "Burger Steaks with Mac n' Cheese & Asparagus", image: 'assets/images/web/burger-steaks-mac-asparagus.jpeg',
    desc: 'Pan-seared burger steaks alongside creamy mac and cheese and roasted asparagus.' },
  { category: 'american', name: 'Burger Steaks with Rice, Deviled Eggs & Corn', image: 'assets/images/web/burger-steaks-rice-deviled-eggs-corncobb.JPG',
    desc: 'Thick burger steaks served over white rice with classic deviled eggs and a buttered corn cob.' },
  { category: 'american', name: 'Black Bean Burgers with Plantain Chips', image: 'assets/images/web/black-bean-burgers-plantain-chips.JPG',
    desc: 'House-made black bean burger on a bun with greens and melted cheese, served with crispy fried plantain chips.' },
  { category: 'american', name: 'Black Bean Patties over Rice with Potato Salad & Broccoli', image: 'assets/images/web/black-bean-patties-rice-potato-salad-broccoli.JPG',
    desc: 'House-made black bean patties over white rice with creamy potato salad and steamed broccoli.' },
  { category: 'asian', name: 'Fried Rice with Bang Bang Shrimp', image: 'assets/images/web/fried-rice-bang-bang-shrimp.JPG',
    desc: 'Wok-fried rice alongside crispy shrimp tossed in a creamy, spicy bang bang sauce.' },
  { category: 'asian', name: 'Fried Rice with Firecracker Shrimp', image: 'assets/images/web/fried-rice-firecracker-shrimp.JPG',
    desc: 'Fried rice paired with boldly spiced firecracker shrimp — a little heat, a lot of flavor.' },
  { category: 'mexican', name: 'Fried Shrimp Tacos', image: 'assets/images/web/fried-shrimp-tacos.JPG',
    desc: 'Crispy fried shrimp tucked into warm tortillas with slaw, salsa, and a squeeze of lime.' },
  { category: 'mexican', name: 'Grilled Shrimp Burrito Bowl', image: 'assets/images/web/grilled-shrimp-burrito-bowl.JPG',
    desc: 'Charred shrimp over cilantro lime rice with black beans, corn, pico, and crema.' },
  { category: 'spanish', name: 'Shrimp Paella', image: 'assets/images/web/shrimp-paella.JPG',
    desc: 'A classic Spanish paella with saffron rice, tender shrimp, and a golden socarrat crust.' },
  { category: 'southern', name: "Shrimp Po' Boy with Red Beans & Rice", image: 'assets/images/web/shrimp-po-boy.jpeg',
    desc: "A New Orleans-style fried shrimp po' boy with all the dressings, alongside red beans and rice." },
  { category: 'pasta', name: '10-Minute Cherry Tomato Pasta', image: 'assets/images/web/10minute-cherry-tomato-pasta.jpeg',
    desc: 'A fast weeknight pasta with burst cherry tomatoes, garlic, and olive oil. On the table in ten minutes.' },
  { category: 'mexican', name: 'Chimichangas', image: 'assets/images/web/chimichangas.JPG',
    desc: 'Crispy deep-fried burritos stuffed with seasoned meat and cheese, served with salsa and sour cream.' },
  { category: 'mexican', name: 'Carne Asada Chips', image: 'assets/images/web/carne-asada-chips.jpeg',
    desc: 'Crispy tortilla chips loaded with grilled carne asada, melted cheese, guacamole, and crema.' },

  // ── Sides ──
  { category: 'sides', name: 'Garlic Roasted Potatoes', image: null,
    desc: 'Crispy, golden potatoes roasted with olive oil and plenty of garlic. A go-to alongside almost anything.' },
  { category: 'sides', name: 'Potato Salad', image: null,
    desc: 'Creamy homemade potato salad. Classic, simple, and always the first thing to disappear.' },
  { category: 'sides', name: 'Caesar Salad', image: null,
    desc: 'Crisp romaine, shaved parmesan, and a bold, garlicky caesar dressing. No croutons for Papa.' },
  { category: 'sides', name: 'Cornbread', image: null,
    desc: 'Golden, slightly sweet skillet cornbread. Essential alongside a bowl of chili or soup.' },
  { category: 'sides', name: 'Coleslaw', image: null,
    desc: 'Creamy, tangy coleslaw with a light hand on the dressing. The cool contrast to crispy fried things.' },
];

// ── Placeholder recipes ────────────────────────────────────────────────────
// Dishes without real recipes show dad jokes instead. Add `ingredients` and
// `steps` arrays to a dish object above to replace its placeholder.

function strHash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

const DAD_JOKES = [
  "What do you call a fake noodle? An impasta.",
  "What do you call cheese that isn't yours? Nacho cheese.",
  "Why did the tomato blush? It saw the salad dressing.",
  "Why don't eggs tell jokes? They'd crack each other up.",
  "What does a nosy pepper do? It gets jalapeño business.",
  "Why did the coffee file a police report? It got mugged.",
  "What do you call a sad strawberry? A blueberry.",
  "Why shouldn't you tell secrets in a cornfield? Too many ears.",
  "What did the baby corn say to the mama corn? \"Where's pop corn?\"",
  "Why did the cookie go to the doctor? It felt crummy.",
  "What do you call a cow with no legs? Ground beef.",
  "What do you call a cow with two legs? Lean beef.",
  "Why don't oysters share their pearls? They're shellfish.",
  "What's a pretzel's favorite dance? The twist.",
  "How do you fix a broken pizza? With tomato paste.",
  "I had a joke about pizza, but it was too cheesy.",
  "Why did the banana go to the doctor? It wasn't peeling well.",
  "What kind of nut has no shell? A doughnut.",
  "What did the hot dog say when it crossed the finish line? \"I'm the wiener!\"",
  "Why did the mushroom get invited to every party? He's a fungi.",
  "What do you call a bear with no teeth? A gummy bear.",
  "Why did the bakers work so late? They kneaded the dough.",
  "What's the best thing to put into a pie? Your teeth.",
  "What did one plate say to the other? \"Dinner's on me.\"",
  "Why did the scarecrow win an award? He was outstanding in his field.",
  "How does a penguin build its house? Igloos it together.",
  "What do you get when you cross a snowman and a vampire? Frostbite.",
  "Why can't your nose be 12 inches long? Because then it would be a foot.",
  "I used to hate facial hair, but then it grew on me.",
  "I'm reading a book about anti-gravity. I can't put it down.",
  "What do you call a fish with no eyes? A fsh.",
  "Why did the bicycle fall over? It was two-tired.",
  "What time did the man go to the dentist? Tooth-hurty.",
  "Dad, can you put my shoes on? No, I don't think they'll fit me.",
  "\"I'm hungry.\" Hi Hungry, I'm Dad.",
  "Did you hear about the restaurant on the moon? Great food, no atmosphere.",
  "What do you call a pile of cats? A meow-ntain.",
  "Why did the math book look so sad? It had too many problems.",
  "What do lawyers wear to court? Lawsuits.",
  "Want to hear a joke about construction? I'm still working on it.",
];

function getRecipeData(dish) {
  if (dish.ingredients && dish.steps) return { ...dish, isPlaceholder: false };
  // Same dish always gets the same jokes, with no repeats on the page
  const start = strHash(dish.name);
  const jokes = Array.from({ length: 9 }, (_, i) => DAD_JOKES[(start + i) % DAD_JOKES.length]);
  return { ...dish, ingredients: jokes.slice(0, 5), steps: jokes.slice(5), isPlaceholder: true };
}

// ── Slug utility ───────────────────────────────────────────────────────────
function toSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Only dishes with a photo are shown; the rest are listed in INCOMPLETE.md
const visibleDishes = dishes.filter(d => d.image);

// Build slug → dish lookup map
const dishBySlug = {};
visibleDishes.forEach(d => { dishBySlug[toSlug(d.name)] = d; });

// ── Search text ────────────────────────────────────────────────────────────
// Ignore case, accents, and punctuation, so "fideua" finds "Fideuà"
function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
}

// ── Render ─────────────────────────────────────────────────────────────────
const root = document.getElementById('menu-root');

const sections = SECTIONS.filter(s => visibleDishes.some(d => d.category === s.id));

sections.forEach(({ id: cat, label }) => {
  const section = document.createElement('section');
  section.className = 'menu-section';
  section.id = cat;
  section.dataset.category = cat;

  section.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">${label}</h2>
      <div class="section-rule"></div>
    </div>
    <div class="menu-grid"></div>`;

  const grid = section.querySelector('.menu-grid');

  visibleDishes.filter(d => d.category === cat).forEach(dish => {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.category = cat;
    card.dataset.search = normalize(`${dish.name} ${dish.desc} ${label}`);

    const photoContent = dish.image
      ? `<img src="${dish.image}" alt="${dish.name}" loading="lazy">`
      : '';

    card.innerHTML = `
      <div class="card-photo${dish.image ? '' : ' placeholder'}" data-label="◉">
        ${photoContent}
      </div>
      <div class="card-body">
        <h3 class="card-name">${dish.name}</h3>
        <p class="card-desc">${dish.desc}</p>
      </div>`;

    if (CLICKABLE_CARDS) {
      card.addEventListener('click', () => {
        location.hash = '#recipe-' + toSlug(dish.name);
      });
    }

    grid.appendChild(card);
  });

  root.appendChild(section);
});

// ── Staggered reveal ───────────────────────────────────────────────────────
document.querySelectorAll('.card').forEach((card, i) => {
  card.style.animationDelay = `${0.4 + i * 0.04}s`;
});

// ── Scroll-to-top visibility ───────────────────────────────────────────────
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
}, { passive: true });

// ── Search and section filter ────────────────────────────────────────────────────────
const filterBar = document.querySelector('.filter-bar');
sections.forEach(({ id, label }) => {
  const btn = document.createElement('button');
  btn.className = 'filter-btn';
  btn.dataset.filter = id;
  btn.textContent = label;
  filterBar.appendChild(btn);
});

const filterBtns = document.querySelectorAll('.filter-btn');
const allBtn = document.querySelector('.filter-btn[data-filter="all"]');

const searchInput = document.getElementById('searchInput');
const searchStatus = document.getElementById('searchStatus');

// Show dishes that are in the chosen section and contain every search word
function applyFilters() {
  const activeBtn = document.querySelector('.filter-btn.active');
  const filter = activeBtn.dataset.filter;
  const query = searchInput.value.trim();
  const words = normalize(query).split(' ').filter(Boolean);
  let count = 0;

  root.classList.add('is-filtering');

  document.querySelectorAll('.menu-section').forEach(sec => {
    const inSection = filter === 'all' || sec.dataset.category === filter;
    let shown = 0;
    sec.querySelectorAll('.card').forEach(card => {
      const match = inSection && words.every(w => card.dataset.search.includes(w));
      card.style.display = match ? '' : 'none';
      if (match) shown++;
    });
    sec.style.display = shown ? '' : 'none';
    count += shown;
  });

  const where = filter === 'all' ? '' : ` in ${activeBtn.textContent}`;
  searchStatus.textContent = !query ? ''
    : count ? `${count} ${count === 1 ? 'dish' : 'dishes'}${where}`
    : `No dishes match “${query}”${where}`;
}

searchInput.addEventListener('input', applyFilters);
searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') searchInput.blur(); // closes the phone keyboard
  if (e.key === 'Escape') { searchInput.value = ''; applyFilters(); }
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Clicking the selected section again goes back to All
    const next = btn.classList.contains('active') ? allBtn : btn;
    filterBtns.forEach(b => b.classList.toggle('active', b === next));
    applyFilters();
  });
});

// ── Recipe detail view ─────────────────────────────────────────────────────
const recipeView = document.getElementById('recipe-view');
const menuElements = () => [
  document.querySelector('.hero'),
  document.querySelector('.search-bar'),
  document.querySelector('.filter-bar'),
  document.getElementById('menu-root'),
  document.querySelector('footer'),
];

function showRecipe(dish) {
  const data = getRecipeData(dish);

  const heroHtml = dish.image
    ? `<img class="recipe-hero-img" src="${dish.image}" alt="${dish.name}">`
    : '';

  const ingredientsHtml = data.ingredients
    .map(i => `<li>${i}</li>`)
    .join('');

  const noteHtml = data.isPlaceholder
    ? '<p class="recipe-placeholder-note">Real recipe coming soon. Until then, please enjoy these dad jokes.</p>'
    : '';

  const stepsHtml = data.steps
    .map(s => `<li>${s}</li>`)
    .join('');

  recipeView.innerHTML = `
    <div class="recipe-detail">
      <div class="recipe-hero${dish.image ? '' : ' no-image'}">
        ${heroHtml}
        <div class="recipe-hero-overlay">
          <span class="recipe-category-badge">${SECTIONS.find(s => s.id === dish.category).label}</span>
          <h1 class="recipe-title">${dish.name}</h1>
          <p class="recipe-hero-desc">${dish.desc}</p>
        </div>
      </div>
      <div class="recipe-back-row">
        <button class="recipe-back-btn" id="recipeBackBtn">← Back to Menu</button>
      </div>
      ${noteHtml}
      <div class="recipe-body">
        <section class="recipe-ingredients">
          <h2 class="recipe-section-heading">Ingredients</h2>
          <ul class="ingredient-list">${ingredientsHtml}</ul>
        </section>
        <section class="recipe-steps">
          <h2 class="recipe-section-heading">Preparation</h2>
          <ol class="step-list">${stepsHtml}</ol>
        </section>
      </div>
    </div>`;

  document.getElementById('recipeBackBtn').addEventListener('click', () => history.back());

  menuElements().forEach(el => { if (el) el.style.display = 'none'; });
  recipeView.classList.add('active');
  recipeView.removeAttribute('hidden');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function showMenu() {
  recipeView.classList.remove('active');
  recipeView.setAttribute('hidden', '');
  recipeView.innerHTML = '';
  menuElements().forEach(el => { if (el) el.style.display = ''; });
}

function handleRoute() {
  const hash = location.hash;
  if (CLICKABLE_CARDS && hash.startsWith('#recipe-')) {
    const slug = hash.slice('#recipe-'.length);
    const dish = dishBySlug[slug];
    if (dish) { showRecipe(dish); return; }
  }
  showMenu();
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', handleRoute);
