const services = [
  { 
    id:1, 
    name:"Standard Home Cleaning", 
    pricePerSqft:45, 
    imageUrl: "https://thumbs.dreamstime.com/b/housewife-cleaning-apartment-vector-illustration-smiling-woman-apron-mop-sparkling-clean-living-room-large-windows-161903392.jpg" 
  },
  { 
    id:2, 
    name:"Deep Cleaning", 
    pricePerSqft:70, 
    imageUrl: "https://topnotchhousecleaners.com/wp-content/uploads/2023/02/office-cleaning.jpg" 
  },
  { 
    id:3, 
    name:"Office & Commercial", 
    pricePerSqft:55, 
    imageUrl: "https://thumbs.dreamstime.com/b/professional-office-cleaning-scene-focus-mop-bright-modern-workspace-environment-clean-organized-featuring-407061705.jpg" 
  },
  { 
    id:4, 
    name:"Post-Construction Clean", 
    pricePerSqft:90, 
    imageUrl: "https://momentumbsla.com/wp-content/uploads/2022/03/post-construction-cleaning-01-res.jpg" 
  },
  { 
    id:5, 
    name:"Carpet & Upholstery", 
    pricePerSqft:65, 
    imageUrl: "https://static.where-e.com/United_States/Iconic-Steam-Cleaning_55d11c2ac2060d2f9d628063bd28cca0.jpg" 
  },
  { 
    id:6, 
    name:"Move-In / Move-Out Cleaning", 
    pricePerSqft:75, 
    imageUrl: "https://www.realsimple.com/thmb/WpR9NcpwIkz1BhCrWnBL58ygj_w=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/move-out-cleaning-2000-0051ac92f2444a7cab4c68d78ee024db.jpg" 
  },
  { 
    id:7, 
    name:"Airbnb & Short-Term Rental Turnover", 
    pricePerSqft:80, 
    imageUrl: "https://static.homeguide.com/assets/images/content/homeguide-house-cleaners-doing-move-out-cleaning.jpg" 
  },
  { 
    id:8, 
    name:"Window & Glass Cleaning", 
    pricePerSqft:50, 
    imageUrl: "https://thumbs.dreamstime.com/b/cleaning-glass-windows-modern-office-building-professional-squeegee-person-large-ensuring-clean-appearance-418484999.jpg" 
  },
  { 
    id:9, 
    name:"Fumigation & Pest Control Cleaning", 
    pricePerSqft:60, 
    imageUrl: "https://thumbs.dreamstime.com/b/person-cleaning-floor-vacuum-cleaner-vector-design-generative-ai-clean-illustration-diligently-near-bright-window-409726178.jpg"  // fallback general cleaning; pest-specific hard to find clean stock
  },
  { 
    id:10, 
    name:"Marble & Floor Polishing", 
    pricePerSqft:85, 
    imageUrl: "https://powerhygiene.com/wp-content/uploads/Depositphotos_812127424_S.webp" 
  },
  { 
    id:11, 
    name:"End of Tenancy / Exit Cleaning", 
    pricePerSqft:78, 
    imageUrl: "https://azure-na-images.contentstack.com/v3/assets/blt738d1897c3c93fa6/blta59f6d2429e6b805/6850462df7cdb07d1e0e640b/resized_FI_Getty_woman_cleaning_apartment_move_out_cleaning.webp" 
  }
];

// Render services
function renderServices() {
  const grid = document.getElementById("services-grid");
  grid.innerHTML = ""; // clear previous

  services.forEach(s => {
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
      <img src="${s.imageUrl}" alt="${s.name}" class="service-image" loading="lazy">
      <div class="service-info">
        <h3>${s.name}</h3>
        <p>From ₦${s.pricePerSqft} per sqft</p>
      </div>
      <button onclick="selectService(${s.id})" class="btn-primary">Select</button>
    `;
    grid.appendChild(card);
  });
}

// Live Quote Calculator
let selectedService = services[0];

function updateQuote() {
  const size = parseInt(document.getElementById("size").value) || 1000;
  const freq = parseFloat(document.getElementById("frequency").value);
  const base = selectedService.pricePerSqft * size;
  const total = Math.round(base * freq);

  document.getElementById("total-price").textContent = `₦${total.toLocaleString()}`;
}

document.getElementById("size").addEventListener("input", updateQuote);
document.getElementById("frequency").addEventListener("change", updateQuote);
document.getElementById("service-type").addEventListener("change", () => {
  const val = document.getElementById("service-type").value;
  selectedService = services.find(s => s.id == val);
  updateQuote();
});

// Populate service dropdown
function populateDropdown() {
  const select = document.getElementById("service-type");
  services.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = s.name;
    select.appendChild(opt);
  });
}

// Booking form
document.getElementById("booking-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("✅ Booking received! We'll call you within 30 minutes.\n\nThank you for choosing SparkleClean! 🧼");
  this.reset();
});

function bookNow() {
  document.getElementById("book").scrollIntoView({ behavior: "smooth" });
}

function selectService(id) {
  selectedService = services.find(s => s.id === id);
  document.getElementById("service-type").value = id;
  updateQuote();
  document.getElementById("quote").scrollIntoView({ behavior: "smooth" });
}

// Initialize everything
window.onload = () => {
  renderServices();
  populateDropdown();
  updateQuote();
};

// Card Preview Logic
const cardPreview = document.getElementById('card-preview');
const cardNumberInput = document.getElementById('card-number');
const cardNameInput = document.getElementById('card-name');
const expiryInput = document.getElementById('expiry');
const cvvInput = document.getElementById('cvv');

// Display elements
const cardNumberDisplay = document.getElementById('card-number-display');
const cardHolderDisplay = document.getElementById('card-holder-display');
const expiryDisplay = document.getElementById('expiry-display');
const cvvDisplay = document.getElementById('cvv-display');
const cardLogo = document.getElementById('card-logo');

// Format card number with spaces
cardNumberInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '').slice(0, 16);
  value = value.match(/.{1,4}/g)?.join(' ') || value;
  e.target.value = value;

  cardNumberDisplay.textContent = value || '•••• •••• •••• ••••';

  // Basic card type detection
  const firstDigit = value[0];
  if (firstDigit === '4') cardLogo.textContent = 'VISA';
  else if (['51','52','53','54','55'].includes(value.slice(0,2))) cardLogo.textContent = 'Mastercard';
  else if (firstDigit === '3') cardLogo.textContent = 'Amex';
  else cardLogo.textContent = 'Card';
});

// Name
cardNameInput.addEventListener('input', (e) => {
  cardHolderDisplay.textContent = e.target.value.toUpperCase() || 'FULL NAME';
});

// Expiry (MM/YY format)
expiryInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '').slice(0, 4);
  if (value.length > 2) value = value.slice(0,2) + ' / ' + value.slice(2);
  e.target.value = value;
  expiryDisplay.textContent = value || 'MM / YY';
});

// CVV + flip card
cvvInput.addEventListener('focus', () => {
  cardPreview.classList.add('flipped');
});

cvvInput.addEventListener('blur', () => {
  cardPreview.classList.remove('flipped');
});

cvvInput.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '').slice(0, 4);
  e.target.value = value;
  cvvDisplay.textContent = value || '•••';
});

// Form submit (demo only)
document.getElementById('payment-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('✅ Card added successfully! (Demo mode)\n\nYou would now proceed to payment confirmation.');
});


// Add this at the bottom of script.js (or inside window.onload)

document.getElementById('booking-form').addEventListener('submit', function(e) {
  e.preventDefault();  // prevent page reload / default submit

  // Optional: you can collect form data here later
  const name    = document.getElementById('name').value;
  const phone   = document.getElementById('phone').value;
  const address = document.getElementById('address').value;
  const date    = document.getElementById('date').value;

  // Quick client-side feedback
  alert(`Booking confirmed for ${name} on ${date}!\nWe'll redirect you to payment...`);

  // Smooth scroll to payment section
  document.getElementById('payment').scrollIntoView({ 
    behavior: 'smooth',
    block: 'start' 
  });

  // Optional: clear form after "submit"
  // this.reset();
});


// Optional – make sure it works even with # anchor
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
  });
});