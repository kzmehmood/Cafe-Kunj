// ═══════════════════════════════════════════════════════════════════
//  CAFE KUNJ — WEBSITE SETTINGS
//  This is the ONLY file you need to edit to run your website.
//
//  HOW TO EDIT (non-technical guide):
//  • Change only the text between the "quotes" or the numbers.
//  • Keep the quotation marks, commas and brackets exactly as they are.
//  • Save the file and the whole website updates automatically.
// ═══════════════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────────────
// 1. WHATSAPP ORDERING NUMBER
// ───────────────────────────────────────────────────────────────────
// Your WhatsApp number in INTERNATIONAL format, digits only:
// no "+", no spaces, no dashes.
// Example: if your number is 0300-1234567, write:  '923001234567'
// (92 is Pakistan's country code, and you drop the first 0.)
//
// ⚠️ PLACEHOLDER — replace '923001234567' with the cafe's real number.
export const WHATSAPP_NUMBER = '923001234567';

// ───────────────────────────────────────────────────────────────────
// 2. BUSINESS INFORMATION
// ───────────────────────────────────────────────────────────────────
export const CAFE_NAME = 'Cafe Kunj';

export const CAFE_ADDRESS = '47W4+87F, Sakrand, 67210, Pakistan';

// Number of Google reviews to display (kept truthful — do not guess).
export const GOOGLE_REVIEW_COUNT = 107;

// Link that opens your cafe on Google Maps / Google reviews.
// To get your own exact link: open Google Maps, search your cafe,
// press "Share", copy the link and paste it between the quotes below.
export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Cafe+Kunj+Sakrand';

// The map shown in the Contact section. You normally do not need to
// change this — it already points to the cafe's location.
export const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=47W4%2B87F%20Sakrand%20Sindh%20Pakistan&output=embed';

// Opening hours — edit the text between the quotes freely.
export const OPENING_HOURS: { days: string; hours: string }[] = [
  { days: 'Monday – Thursday', hours: '10:00 AM – 11:00 PM' },
  { days: 'Friday', hours: '2:00 PM – 11:30 PM' },
  { days: 'Saturday – Sunday', hours: '10:00 AM – 11:30 PM' },
];

// ───────────────────────────────────────────────────────────────────
// 3. MENU
// ───────────────────────────────────────────────────────────────────
// ⚠️ ALL PRICES BELOW ARE SAMPLE PRICES — replace them with the cafe's
// real prices. Prices are in PKR (whole numbers, e.g. 450 = Rs 450).
//
// HOW TO CHANGE A PRICE:  find the item, then change  price: 450  →
// your price, e.g.  price: 525.   Save — done.
//
// HOW TO CHANGE A NAME / DESCRIPTION: edit the text between the quotes.
//
// HOW TO ADD A NEW ITEM: copy a whole { ... } block (including the
// curly braces), paste it after the last one in the list, and change
// the id (make it different, e.g. 'burger-new1'), name, description,
// price and image link.
//
// HOW TO REMOVE AN ITEM: delete its whole { ... } block.
//
// IMAGES: each image is a web link between quotes. Paste a link to
// your own photo of the dish (e.g. uploaded to Google Photos as a
// public link or any image hosting) to use a real photo.

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'burgers',
    label: 'Burgers',
    items: [
      {
        id: 'burger-classic',
        name: 'Classic Beef Burger',
        description:
          'Juicy beef patty, cheddar cheese, fresh lettuce, tomato and our signature sauce in a toasted bun.',
        price: 450, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/8162589/pexels-photo-8162589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'burger-chicken',
        name: 'Crispy Chicken Burger',
        description:
          'Golden fried chicken fillet with creamy mayo, crisp lettuce and pickles.',
        price: 400, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/10935114/pexels-photo-10935114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'burger-zinger',
        name: 'Zinger Deluxe',
        description:
          'Spicy crispy fillet, cheese slice, jalapeños and cool mayo for a fiery bite.',
        price: 480, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/40690540/pexels-photo-40690540.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'burger-gourmet',
        name: 'Gourmet Beef Special',
        description:
          'Double-layered beef with melted cheese, caramelised onions and house sauce.',
        price: 550, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/4315148/pexels-photo-4315148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'pizza',
    label: 'Pizza',
    items: [
      {
        id: 'pizza-margherita',
        name: 'Margherita Pizza',
        description:
          'Fresh mozzarella, ripe tomatoes and basil on a hand-stretched crust.',
        price: 600, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/31596394/pexels-photo-31596394.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'pizza-pepperoni',
        name: 'Pepperoni Feast',
        description:
          'Loaded with pepperoni, onions and bubbling cheese over rich tomato sauce.',
        price: 750, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/31094832/pexels-photo-31094832.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'pizza-veggie',
        name: 'Garden Veggie Pizza',
        description:
          'Mushrooms, capsicum, olives and onion on a cheesy vegetable base.',
        price: 650, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/6493570/pexels-photo-6493570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'pizza-supreme',
        name: 'Supreme Pizza',
        description:
          'A loaded combination of chicken, mushrooms, peppers and double cheese.',
        price: 800, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/5903316/pexels-photo-5903316.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    items: [
      {
        id: 'sandwich-club',
        name: 'Club Sandwich',
        description:
          'Triple-layered toast with grilled chicken, egg, cheese and fresh salad. Served with fries.',
        price: 420, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/5639689/pexels-photo-5639689.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'sandwich-grilled',
        name: 'Grilled Chicken Sandwich',
        description:
          'Marinated grilled chicken with mayo and lettuce in a warm grilled bun.',
        price: 380, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/16845663/pexels-photo-16845663.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'sandwich-veggie',
        name: 'Veggie Sandwich',
        description:
          'Fresh garden vegetables, cheese and mint mayo stacked on soft bread.',
        price: 320, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/15662232/pexels-photo-15662232.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'sandwich-fries',
        name: 'Chicken Sandwich & Fries',
        description:
          'A hearty sandwich served with crispy golden fries and dip.',
        price: 460, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/1239347/pexels-photo-1239347.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'fast-food',
    label: 'Fast Food',
    items: [
      {
        id: 'ff-broast',
        name: 'Chicken Broast',
        description:
          'Crispy golden broast chicken, marinated in spices and fried to perfection.',
        price: 500, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/5474676/pexels-photo-5474676.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'ff-wings',
        name: 'Fried Chicken Wings',
        description:
          'Crunchy wings tossed in a spicy seasoning, served hot.',
        price: 350, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/9872916/pexels-photo-9872916.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'ff-platter',
        name: 'Fried Chicken Platter',
        description:
          'Broast pieces with fries, coleslaw and dipping sauce — a full meal.',
        price: 700, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/36879217/pexels-photo-36879217.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'ff-fries',
        name: 'Loaded Fries',
        description: 'Crispy fries topped with cheese sauce and peri-peri sprinkle.',
        price: 250, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/20532527/pexels-photo-20532527.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'coffee',
    label: 'Coffee',
    items: [
      {
        id: 'coffee-latte',
        name: 'Café Latte',
        description:
          'Smooth espresso with velvety steamed milk and delicate latte art.',
        price: 300, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/11385490/pexels-photo-11385490.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'coffee-cappuccino',
        name: 'Cappuccino',
        description:
          'Rich espresso topped with thick, foamy milk and a dusting of cocoa.',
        price: 280, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/459489/pexels-photo-459489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'coffee-espresso',
        name: 'Espresso',
        description: 'A bold, concentrated shot of freshly ground coffee beans.',
        price: 200, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/4353571/pexels-photo-4353571.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'coffee-mocha',
        name: 'Café Mocha',
        description:
          'Espresso blended with chocolate and milk, finished with foam.',
        price: 350, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/207271/pexels-photo-207271.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'cold-drinks',
    label: 'Cold Drinks',
    items: [
      {
        id: 'drink-lemon-mint',
        name: 'Lemon Mint Cooler',
        description:
          'Fresh lemon and crushed mint over ice — the perfect refresher.',
        price: 180, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/31000076/pexels-photo-31000076.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'drink-mojito',
        name: 'Virgin Mojito',
        description:
          'Lime, mint and soda with crushed ice, sparkling and refreshing.',
        price: 250, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/7376794/pexels-photo-7376794.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'drink-iced-tea',
        name: 'Citrus Iced Tea',
        description: 'Chilled tea with a bright citrus twist, served over ice.',
        price: 200, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/32612248/pexels-photo-32612248.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'drink-tropical',
        name: 'Tropical Fruit Punch',
        description:
          'A vibrant blend of seasonal fruits, lightly sweetened and icy cold.',
        price: 280, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/16887784/pexels-photo-16887784.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      {
        id: 'dessert-choc-cake',
        name: 'Chocolate Fudge Cake',
        description:
          'Rich, moist chocolate layers topped with a silky fudge ganache.',
        price: 320, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/132694/pexels-photo-132694.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'dessert-choc-berry',
        name: 'Chocolate Berry Slice',
        description:
          'Decadent chocolate cake crowned with fresh strawberries.',
        price: 380, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/12927134/pexels-photo-12927134.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'dessert-kitkat',
        name: 'KitKat Crunch Cake',
        description:
          'Chocolate cake with a crunchy wafer topping — a crowd favourite.',
        price: 350, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/13539254/pexels-photo-13539254.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        id: 'dessert-blackberry',
        name: 'Dark Chocolate Berry Cake',
        description:
          'Intense dark chocolate finished with ripe seasonal berries.',
        price: 400, // SAMPLE price — replace with real price
        image:
          'https://images.pexels.com/photos/4329844/pexels-photo-4329844.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
];
