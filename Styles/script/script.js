/* Simple frontend interactivity for demo purposes.
   Replace demo logic with backend / ML when available.
*/

document.addEventListener('DOMContentLoaded', () => {
  // Seed recommendation (very simple rule-based demo)
  const recommendBtn = document.getElementById('recommendSeeds');
  recommendBtn.onclick = () => {
    const soil = document.getElementById('soilType').value;
    const season = document.getElementById('season').value;
    const water = document.getElementById('water').value;
    const list = document.getElementById('seedList');

    let recommendations = [];

    // Basic rule examples
    if (soil === 'loamy' && season === 'kharif') recommendations.push({name:'Rice (short-duration)', yield:'3.5 t/ha', notes:'Good for rainy season'});
    if (soil === 'sandy' && season === 'summer') recommendations.push({name:'Pearl Millet', yield:'1.2 t/ha', notes:'Drought tolerant'});
    if (soil === 'clayey' && water === 'irrigated') recommendations.push({name:'Wheat', yield:'4.0 t/ha', notes:'Irrigation required'});
    if (recommendations.length === 0){
      recommendations.push({name:'Maize', yield:'2.5 t/ha', notes:'General purpose crop'});
    }

    // Render
    list.innerHTML = recommendations.map(r => {
      return `<div class="seed-card">
                <strong>${r.name}</strong>
                <p class="muted">Expected yield: ${r.yield}</p>
                <p>${r.notes}</p>
              </div>`;
    }).join('');
  };

  // Soil advice
  document.getElementById('soilCheck').onclick = () => {
    const ph = parseFloat(document.getElementById('ph').value);
    const moisture = document.getElementById('moisture').value;
    const panel = document.getElementById('soilAdvice');

    if (isNaN(ph)) {
      panel.innerHTML = `<p class="muted">Please enter a valid pH value (0-14).</p>`;
      return;
    }

    let advice = [];
    if (ph < 5.5) advice.push('Acidic soil: add lime to raise pH.');
    else if (ph <= 7.5) advice.push('Neutral soil: suitable for most crops.');
    else advice.push('Alkaline soil: consider sulfur or acidifying fertilizers.');

    if (moisture === 'low') advice.push('Low moisture: consider drought-resistant varieties and mulching.');
    if (moisture === 'high') advice.push('High moisture: ensure drainage and avoid waterlogging.');

    panel.innerHTML = `<ul>${advice.map(a => `<li>${a}</li>`).join('')}</ul>`;
  };

  // Image preview for disease detection
  const leafInput = document.getElementById('leafImage');
  const preview = document.getElementById('imagePreview');
  leafInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) {
      preview.textContent = 'No image uploaded';
      return;
    }
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.onload = () => URL.revokeObjectURL(img.src);
    preview.innerHTML = '';
    preview.appendChild(img);
  });

  // Demo detect button (placeholder)
  document.getElementById('detectBtn').onclick = () => {
    const result = document.getElementById('detectResult');
    // Very simple demo: random message
    const messages = [
      'No disease detected — leaf looks healthy.',
      'Possible fungal infection: early blight. Recommend fungicide + pruning.',
      'Signs of nutrient deficiency (nitrogen). Recommend top-dress fertilizer.'
    ];
    result.innerHTML = `<p>${messages[Math.floor(Math.random()*messages.length)]}</p>`;
  };

  // Calculator
  document.getElementById('calcBtn').onclick = () => {
    const seed = parseFloat(document.getElementById('seedCost').value) || 0;
    const fert = parseFloat(document.getElementById('fertCost').value) || 0;
    const pest = parseFloat(document.getElementById('pestCost').value) || 0;
    const labor = parseFloat(document.getElementById('laborCost').value) || 0;
    const yieldKg = parseFloat(document.getElementById('yieldKg').value) || 0;
    const priceKg = parseFloat(document.getElementById('priceKg').value) || 0;

    const totalCost = seed + fert + pest + labor;
    const revenue = yieldKg * priceKg;
    const profit = revenue - totalCost;

    document.getElementById('totalCost').textContent = `Total cost: $${totalCost.toFixed(2)}`;
    document.getElementById('expectedRevenue').textContent = `Expected revenue: $${revenue.toFixed(2)}`;
    document.getElementById('netProfit').textContent = `Net profit: $${profit.toFixed(2)}`;
  };

  // Marketplace posting (client-only demo)
  document.getElementById('postBtn').onclick = () => {
    const name = document.getElementById('postName').value || 'Unnamed';
    const qty = document.getElementById('postQty').value || '0';
    const price = document.getElementById('postPrice').value || '0';
    const list = document.getElementById('marketList');
    const imgInput = document.getElementById('postImage');
    let imgSrc = 'assets/product1.png';
    if (imgInput.files && imgInput.files[0]) {
      imgSrc = URL.createObjectURL(imgInput.files[0]);
    }
    const node = document.createElement('div');
    node.className = 'market-item';
    node.innerHTML = `<img src="${imgSrc}" alt=""><div><strong>${name}</strong><p>Qty: ${qty} kg • $${price}/kg</p><a class="btn ghost tiny" href="#">Contact</a></div>`;
    list.prepend(node);
  };

  // year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
});
