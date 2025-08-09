const pages = {
  home: `
    <h2>Welcome to Toys Store</h2>
    <p>Your one-stop shop for fun, safe, and creative toys for all ages!</p>
    <p>We believe that play is an essential part of childhood development. Our carefully curated collection includes toys that spark imagination, improve motor skills, and bring endless fun to children of all ages. From toddlers to teens, we have something for everyone.</p>
    <p>Whether you're shopping for a birthday gift, holiday surprise, or just a little treat, our store offers high-quality toys at affordable prices. Explore our products and discover why families love shopping with us.</p>
  `,
  products: `
    <h2>Our Products</h2>
    <div class="product-grid">
      <div class="product">
        <img src="https://i.pinimg.com/736x/e4/44/8c/e4448c2025e608dbd55ed331a3a0fa6a.jpg" alt="Toy 1" />
        <h3>Teddy Bear</h3>
        <p>$15</p>
      </div>
      <div class="product">
        <img src="https://5.imimg.com/data5/SELLER/Default/2023/7/328105716/IR/QL/TQ/192867732/0-500x500.jpg" alt="Toy 2" />
        <h3>Building Blocks</h3>
        <p>$20</p>
      </div>
      <div class="product">
        <img src="https://m.media-amazon.com/images/I/816-w7RzbcL.jpg" alt="Toy 3" />
        <h3>Remote Car</h3>
        <p>$30</p>
      </div>
    </div>
  `,
  about: `
    <h2>About Us</h2>
    <p>Toys Store is dedicated to bringing joy to children through high-quality toys that inspire creativity and learning.</p>
    <p>Our journey began with a passion for creating memorable moments for kids. Over the years, we have grown into a trusted store that parents rely on for safe, durable, and exciting toys. Every product in our collection is tested to meet safety standards and designed to deliver lasting fun.</p>
    <p>We are committed to making shopping for toys a delightful experience. From friendly customer service to fast delivery, we ensure every step is hassle-free. Join our growing family of happy customers and let us help you make playtime extraordinary.</p>
  `,
  contact: `
    <h2>Contact Us</h2>
    <form>
      <label>Name: <input type="text" /></label><br>
      <label>Email: <input type="email" /></label><br>
      <label>Message:<br><textarea></textarea></label><br>
      <button type="submit">Send</button>
    </form>
  `
};

function loadPage() {
  const hash = window.location.hash.substring(1) || 'home';
  document.getElementById('content').innerHTML = pages[hash] || pages.home;
}

window.addEventListener('hashchange', loadPage);
window.addEventListener('load', loadPage);