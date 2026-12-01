const recForm = document.getElementById('community-rec-form');
const statusBox = document.getElementById('form-status');
const feedContainer = document.getElementById('community-feed');

if (recForm) {
  recForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const nameInput = document.getElementById('sender-name');
    const destInput = document.getElementById('rec-destination');
    const categoryInput = document.getElementById('rec-category');
    const featureInput = document.getElementById('rec-feature'); // Added
    const tipInput = document.getElementById('rec-tip');
    const gearInput = document.getElementById('rec-gear');

    const name = nameInput.value.trim();
    const destination = destInput.value.trim();
    const category = categoryInput.value;
    const feature = featureInput.value; // Added
    const tip = tipInput.value.trim();
    const gear = gearInput.value.trim() || 'Comfortable walking shoes';

    // Accessible validation: focus the first empty required field
    if (!name) {
      statusBox.textContent = 'Please enter your name before submitting.';
      statusBox.className = 'status-message error';
      nameInput.focus();
      return;
    }
    if (!destination) {
      statusBox.textContent = 'Please enter a destination before submitting.';
      statusBox.className = 'status-message error';
      destInput.focus();
      return;
    }
    if (!tip) {
      statusBox.textContent = 'Please share a travel tip or recommendation before submitting.';
      statusBox.className = 'status-message error';
      tipInput.focus();
      return;
    }

    // Build the new postcard safely (Updated to match Amanda H.'s card)
    const article = document.createElement('article');
    article.className = 'rec-card';

    const heading = document.createElement('h4');
    heading.textContent = `${destination} `;

    const tag = document.createElement('span');
    tag.className = 'type-tag';
    tag.textContent = `${category} • ${feature}`;
    heading.appendChild(tag);

    const tipPara = document.createElement('p');
    tipPara.textContent = `"${tip}"`;

    const metaPara = document.createElement('p');
    metaPara.className = 'rec-meta';
    metaPara.innerHTML = `<strong>Travel Essential:</strong> `;
    metaPara.appendChild(document.createTextNode(`${gear}; `));

    const authorEm = document.createElement('em');
    authorEm.textContent = `Submitted by: ${name}`;
    metaPara.appendChild(authorEm);

    article.appendChild(heading);
    article.appendChild(tipPara);
    article.appendChild(metaPara);

    feedContainer.appendChild(article);

    statusBox.textContent = `Thank you, ${name}! Your postcard for ${destination} has been added below.`;
    statusBox.className = 'status-message success';
    recForm.reset();
  });
}
