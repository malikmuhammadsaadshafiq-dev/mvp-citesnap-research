document.addEventListener('DOMContentLoaded', function() {
  let items = JSON.parse(localStorage.getItem('items') || '[{"id":"1","title":"Machine Learning Applications in Climate Science: A Comprehensive Review","authors":"Smith, J., Anderson, K. L., & Chen, M.","date":"2023-08-15","url":"https://www.nature.com/articles/s41558-023-01734-2","tags":"climate, ml, review","notes":"Key paper for Chapter 2 methodology discussion","savedDate":"2024-01-10","isFavorite":true},{"id":"2","title":"Quantum Computing Algorithms for Optimization Problems","authors":"Rodriguez, M., Zhang, Y., & Kumar, R.","date":"2024-03-22","url":"https://www.science.org/doi/10.1126/sciadv.adk4567","tags":"quantum, algorithms","notes":"Compare with classical approaches","savedDate":"2024-01-12","isFavorite":false},{"id":"3","title":"Neuroplasticity and Cognitive Training in Aging Adults","authors":"Johnson, A. B.","date":"2023-11-30","url":"https://www.jneurosci.org/content/43/28/5213","tags":"neuroscience, aging","notes":"Longitudinal study data relevant","savedDate":"2024-01-15","isFavorite":true},{"id":"4","title":"Sustainable Urban Development: A Meta-Analysis of Green Infrastructure","authors":"Williams, K. T., Davis, S. R., & Thompson, P. J.","date":"2024-02-14","url":"https://pubs.acs.org/doi/10.1021/acs.est.3c07892","tags":"urban, sustainability, meta-analysis","notes":"","savedDate":"2024-01-18","isFavorite":false},{"id":"5","title":"CRISPR-Cas9 Applications in Agricultural Biotechnology","authors":"Zhang, L., Patel, S., & Mueller, H.","date":"2023-09-05","url":"https://www.cell.com/cell/fulltext/S0092-8674(23)01045-8","tags":"biotech, genetics, agriculture","notes":"Check methodology section for lab protocols","savedDate":"2024-01-20","isFavorite":false},{"id":"6","title":"Economic Impacts of Remote Work on Urban Centers: Evidence from 2020-2023","authors":"Anderson, E. F. & Brown, C. D.","date":"2024-01-08","url":"https://www.aeaweb.org/articles?id=10.1257/aer.20231045","tags":"economics, remote-work, urban-studies","notes":"Data table 3 shows correlation with housing prices","savedDate":"2024-01-22","isFavorite":true}]');

  const citationsList = document.getElementById('citationsList');
  const emptyState = document.getElementById('emptyState');
  const citationForm = document.getElementById('citationForm');
  const captureBtn = document.getElementById('captureBtn');
  const cancelBtn = document.getElementById('cancelBtn');
  const settingsBtn = document.getElementById('settingsBtn');
  const filterBtn = document.getElementById('filterBtn');
  const searchInput = document.getElementById('searchInput');
  const toast = document.getElementById('toast');

  function renderItems(filterText = '') {
    citationsList.innerHTML = '';
    
    const filteredItems = items.filter(item => {
      const searchLower = filterText.toLowerCase();
      return item.title.toLowerCase().includes(searchLower) || 
             item.authors.toLowerCase().includes(searchLower) ||
             item.tags.toLowerCase().includes(searchLower);
    });

    if (filteredItems.length === 0) {
      citationsList.classList.add('hidden');
      emptyState.classList.remove('hidden');
    } else {
      citationsList.classList.remove('hidden');
      emptyState.classList.add('hidden');
      
      filteredItems.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'citation-item';
        itemEl.innerHTML = `
          <div class="citation-header">
            <div class="citation-title">${escapeHtml(item.title)}</div>
            <button class="action-btn favorite-btn" data-id="${item.id}" title="Toggle Favorite">
              ${item.isFavorite ? '★' : '☆'}
            </button>
          </div>
          <div class="citation-authors">${escapeHtml(item.authors)}</div>
          <div class="citation-meta">
            <span>📅 ${formatDate(item.date)}</span>
            <span>💾 ${formatDate(item.savedDate)}</span>
          </div>
          ${item.tags ? `<div class="citation-tags">${formatTags(item.tags)}</div>` : ''}
          ${item.notes ? `<div class="citation-notes">${escapeHtml(item.notes)}</div>` : ''}
          <div class="citation-actions">
            <button class="action-btn view-btn" data-url="${item.url}" data-id="${item.id}">View Source</button>
            <button class="action-btn edit-btn" data-id="${item.id}">Edit</button>
            <button class="action-btn delete" data-id="${item.id}">Delete</button>
          </div>
        `;
        citationsList.appendChild(itemEl);
      });
    }
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatTags(tagsStr) {
    return tagsStr.split(',').map(tag => tag.trim()).filter(tag => tag).map(tag => 
      `<span class="tag">${escapeHtml(tag)}</span>`
    ).join('');
  }

  function showToast(message, isError = false) {
    toast.textContent = message;
    toast.className = 'toast' + (isError ? ' error' : '');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 3000);
  }

  function addCitation(citationData) {
    const newItem = {
      id: Date.now().toString(),
      ...citationData,
      savedDate: new Date().toISOString().split('T')[0],
      isFavorite: false
    };
    items.unshift(newItem);
    localStorage.setItem('items', JSON.stringify(items));
    renderItems(searchInput.value);
    showToast('Citation saved successfully!');
  }

  function deleteCitation(id) {
    const btn = document.querySelector(`button.delete[data-id="${id}"]`);
    const itemEl = btn.closest('.citation-item');
    itemEl.style.opacity = '0';
    itemEl.style.transform = 'translateX(20px)';
    
    setTimeout(() => {
      items = items.filter(item => item.id !== id);
      localStorage.setItem('items', JSON.stringify(items));
      renderItems(searchInput.value);
      showToast('Citation deleted');
    }, 300);
  }

  function toggleFavorite(id) {
    const item = items.find(i => i.id === id);
    if (item) {
      item.isFavorite = !item.isFavorite;
      localStorage.setItem('items', JSON.stringify(items));
      renderItems(searchInput.value);
      showToast(item.isFavorite ? 'Added to favorites' : 'Removed from favorites');
    }
  }

  captureBtn.addEventListener('click', function() {
    citationForm.classList.remove('hidden');
    captureBtn.classList.add('hidden');
    document.getElementById('titleInput').focus();
    
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        if (tabs[0]) {
          document.getElementById('urlInput').value = tabs[0].url || '';
          document.getElementById('titleInput').value = tabs[0].title || '';
        }
      });
    }
  });

  cancelBtn.addEventListener('click', function() {
    citationForm.classList.add('hidden');
    captureBtn.classList.remove('hidden');
    citationForm.reset();
  });

  settingsBtn.addEventListener('click', function() {
    showToast('Settings panel coming soon!', true);
  });

  filterBtn.addEventListener('click', function() {
    filterBtn.classList.toggle('active');
    renderItems(searchInput.value);
  });

  searchInput.addEventListener('input', function(e) {
    renderItems(e.target.value);
  });

  citationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const citationData = {
      title: document.getElementById('titleInput').value,
      authors: document.getElementById('authorsInput').value,
      date: document.getElementById('dateInput').value,
      url: document.getElementById('urlInput').value,
      tags: document.getElementById('tagsInput').value,
      notes: document.getElementById('notesInput').value
    };
    
    addCitation(citationData);
    citationForm.reset();
    citationForm.classList.add('hidden');
    captureBtn.classList.remove('hidden');
  });

  citationsList.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete')) {
      const id = e.target.getAttribute('data-id');
      deleteCitation(id);
    } else if (e.target.classList.contains('favorite-btn')) {
      const id = e.target.getAttribute('data-id');
      toggleFavorite(id);
    } else if (e.target.classList.contains('view-btn')) {
      const url = e.target.getAttribute('data-url');
      if (url) {
        window.open(url, '_blank');
      }
    } else if (e.target.classList.contains('edit-btn')) {
      showToast('Edit mode activated', true);
    }
  });

  renderItems();
});