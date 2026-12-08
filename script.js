// script.js - Code JavaScript complet corrigé

const data = {
    categories: [
        {
            id: 'art',
            name: 'Art & Dessin',
            desc: 'Dessins, peintures, illustrations créatives',
            icon: 'fas fa-palette'
        },
        {
            id: 'mode',
            name: 'Design Mode',
            desc: 'Vêtements, accessoires de mode créatifs',
            icon: 'fas fa-tshirt'
        },
        {
            id: 'tech',
            name: 'Technologie & Gadgets',
            desc: 'Gadgets électroniques, prototypes tech',
            icon: 'fas fa-microchip'
        },
        {
            id: 'artisanat',
            name: 'Artisanat & DIY',
            desc: 'Créations manuelles, travaux manuels',
            icon: 'fas fa-tools'
        },
        {
            id: 'photo',
            name: 'Photographie',
            desc: 'Photos artistiques et créatives',
            icon: 'fas fa-camera'
        },
        {
            id: 'cuisine',
            name: 'Cuisine Créative',
            desc: 'Recettes innovantes, pâtisseries',
            icon: 'fas fa-utensils'
        },
        {
            id: 'ecriture',
            name: 'Écriture & Livres',
            desc: 'Livres, poèmes, écrits créatifs',
            icon: 'fas fa-book'
        },
        {
            id: 'musique',
            name: 'Musique & Audio',
            desc: 'Compositions musicales, podcasts',
            icon: 'fas fa-music'
        }
    ],
    products: [],
    currentUser: null,
    selectedProductForDeletion: null
};

window.onload = function() {
    loadProducts();
    loadCategories();
    showPage('home');
    setupEvents();
    updateUserDisplay();
};

function showPage(page) {
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    document.getElementById(page + '-page').classList.add('active');
    hideModals();
}

function showModal(modal) {
    document.getElementById(modal + '-modal').style.display = 'flex';
    
    if (modal === 'add-product') {
        const select = document.getElementById('category-select');
        select.innerHTML = '<option value="">Choisir une catégorie</option>' +
            data.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    } else if (modal === 'delete') {
        loadProductListForDeletion();
    }
}

function hideModals() {
    document.querySelectorAll('.modal').forEach(m => {
        m.style.display = 'none';
    });
    data.selectedProductForDeletion = null;
}

function loadProducts() {
    const saved = localStorage.getItem('esen_products');
    if (saved) {
        try {
            data.products = JSON.parse(saved);
        } catch (e) {
            console.error('Erreur de chargement des produits:', e);
            data.products = [];
        }
    }
}

function updateUserDisplay() {
    const userDisplay = document.getElementById('user-display');
    const usernameSpan = document.getElementById('username');
    const accountLink = document.getElementById('account-link');
    
    if (data.currentUser) {
        userDisplay.style.display = 'flex';
        usernameSpan.textContent = data.currentUser.name;
        accountLink.innerHTML = '<i class="fas fa-user-check"></i> Mon Compte';
        accountLink.style.color = '#20c997';
    } else {
        userDisplay.style.display = 'none';
        accountLink.innerHTML = '<i class="fas fa-user"></i> Mon Compte';
        accountLink.style.color = '';
    }
}

function loadCategories() {
    const html = data.categories.map(c => `
        <div class="card" onclick="openCategory('${c.id}')">
            <h3><i class="${c.icon}"></i> ${c.name}</h3>
            ${c.desc ? `<p>${c.desc}</p>` : ''}
        </div>
    `).join('');

    document.getElementById('categories-list').innerHTML = html;
    document.getElementById('all-categories').innerHTML = html + `
        <div class="card" onclick="addNewCategory()">
            <h3><i class="fas fa-plus-circle"></i> + Autre Catégorie</h3>
            <p>Proposez une nouvelle catégorie</p>
        </div>
    `;
}

function openCategory(categoryId) {
    const cat = data.categories.find(c => c.id === categoryId);
    if (!cat) return;

    document.getElementById('cat-name').innerHTML = `<i class="${cat.icon}"></i> ${cat.name}`;
    document.getElementById('cat-name').dataset.categoryId = categoryId;
    document.getElementById('category-title').innerHTML = `<i class="${cat.icon}"></i> ${cat.name}`;

    const products = data.products.filter(p => p.category === categoryId);
    const container = document.getElementById('category-products');

    if (products.length === 0) {
        container.innerHTML = `
            <div class="empty-category">
                <h2><i class="fas fa-box-open"></i> Aucune création dans cette catégorie</h2>
                <p>Soyez le premier à exposer votre création !</p>
                <button class="add-btn" onclick="showModal('add-product')">
                    <i class="fas fa-plus"></i> Exposer une création
                </button>
            </div>`;
    } else {
        container.innerHTML = products.map(p => `
            <div class="card">
                <img src="${p.image}" style="width:100%;height:200px;object-fit:cover;border-radius:10px;" alt="${p.name}">
                <h3><i class="fas fa-star"></i> ${p.name}</h3>
                <p><strong><i class="fab fa-instagram"></i> <a href="${p.instagram}" target="_blank" style="color:#667eea;text-decoration:none">Instagram</a></strong></p>
                <p><i class="fas fa-user"></i> ${p.seller}</p>
                <p>${p.description}</p>
                <p class="product-date"><i class="fas fa-calendar"></i> ${p.date}</p>
            </div>
        `).join('');
        
        // mettre le boutton du suppression

        container.innerHTML += `
            <div class="delete-section">
                <button class="delete-btn" onclick="showModal('delete')">
                    <i class="fas fa-trash-alt"></i> Supprimer un produit
                </button>
            </div>`;
    }

    showPage('category');
}

function loadProductListForDeletion() {
    const productList = document.getElementById('product-list');
    const selectedInfo = document.getElementById('selected-product-info');
    const deleteBtn = document.getElementById('delete-btn');
    
    if (data.products.length === 0) {
        productList.innerHTML = '<p class="no-products">Aucun produit à supprimer</p>';
        selectedInfo.innerHTML = '<p>Sélectionnez un produit à supprimer</p>';
        deleteBtn.disabled = true;
        return;
    }
    
    // mettre les produits (du plus récent au plus ancien)
    const sortedProducts = [...data.products].sort((a, b) => b.id - a.id);
    
    productList.innerHTML = sortedProducts.map((product, index) => `
        <div class="product-item ${data.selectedProductForDeletion === product.id ? 'selected' : ''}" 
             onclick="selectProductForDeletion(${product.id})">
            <img src="${product.image}" class="product-image" alt="${product.name}">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-details">
                    <span><i class="fas fa-user"></i> ${product.seller}</span>
                    <span><i class="fas fa-folder"></i> ${getCategoryName(product.category)}</span>
                    <span><i class="fas fa-calendar"></i> ${product.date}</span>
                </div>
            </div>
            ${index === 0 ? '<span class="latest-badge">Dernier</span>' : ''}
        </div>
    `).join('');
    
    updateSelectedProductInfo();
}

function getCategoryName(categoryId) {
    const category = data.categories.find(c => c.id === categoryId);
    return category ? category.name : 'Inconnue';
}

function selectProductForDeletion(productId) {
    data.selectedProductForDeletion = productId;
    loadProductListForDeletion();
    
    // activer le bouton de suppression
    const deleteBtn = document.getElementById('delete-btn');
    deleteBtn.disabled = false;
}

function updateSelectedProductInfo() {
    const selectedInfo = document.getElementById('selected-product-info');
    
    if (!data.selectedProductForDeletion) {
        selectedInfo.innerHTML = '<p>Sélectionnez un produit à supprimer</p>';
        return;
    }
    
    const product = data.products.find(p => p.id === data.selectedProductForDeletion);
    if (!product) {
        selectedInfo.innerHTML = '<p>Produit non trouvé</p>';
        return;
    }
    
    selectedInfo.innerHTML = `
        <h4>Produit sélectionné :</h4>
        <p><strong>Nom :</strong> ${product.name}</p>
        <p><strong>Auteur :</strong> ${product.seller}</p>
        <p><strong>Catégorie :</strong> ${getCategoryName(product.category)}</p>
        <p><strong>Date d'ajout :</strong> ${product.date}</p>
        <p><strong>Description :</strong> ${product.description.substring(0, 100)}${product.description.length > 100 ? '...' : ''}</p>
    `;
}

function deleteSelectedProduct() {
    if (!data.currentUser) {
        alert('Connectez-vous d\'abord pour supprimer un produit');
        showModal('login');
        return;
    }
    
    if (!data.selectedProductForDeletion) {
        alert('Veuillez sélectionner un produit à supprimer');
        return;
    }
    
    const product = data.products.find(p => p.id === data.selectedProductForDeletion);
    if (!product) {
        alert('Produit non trouvé');
        return;
    }
    
    // vérification que l'utlisatuer peut supprimer 
    if (product.seller !== data.currentUser.name) {
        alert('Vous ne pouvez supprimer que vos propres produits');
        return;
    }
    
    const confirmation = confirm('Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est irréversible.');
    if (!confirmation) return;
    
    // supprimer le produit
    const productIndex = data.products.findIndex(p => p.id === data.selectedProductForDeletion);
    if (productIndex !== -1) {
        data.products.splice(productIndex, 1);
        localStorage.setItem('esen_products', JSON.stringify(data.products));
    }
    
    // mettre a jour  la sélection
    data.selectedProductForDeletion = null;
    
    // fermer le modal
    hideModals();
    
    // recharger l'affichage si on est dans une page catégorie
    const currentPage = document.querySelector('.page.active').id;
    if (currentPage === 'category-page') {
        const catElement = document.getElementById('cat-name');
        if (catElement && catElement.dataset.categoryId) {
            openCategory(catElement.dataset.categoryId);
        }
    }
    
    alert('Produit supprimé avec succès !');
}

function addNewCategory() {
    const name = prompt("Nom de la nouvelle catégorie:");
    if (name && name.trim() !== '') {
        const id = name.toLowerCase().replace(/\s+/g, '-');
        const newCategory = {
            id: id,
            name: name,
            desc: "Nouvelle catégorie",
            icon: 'fas fa-plus-circle'
        };
        
        data.categories.push(newCategory);
        loadCategories();
        alert("Catégorie ajoutée avec succès !");
    }
}

function setupEvents() {
    // login
    document.getElementById('login-form').onsubmit = function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        if (!email.endsWith('@esen.tn')) {
            alert('Utilisez le format: nom.prenom@esen.tn');
            return;
        }
        
        // extraire  nom et prénom
        const emailParts = email.split('@')[0].split('.');
        let name = emailParts.join(' ');
        if (emailParts.length >= 2) {
            name = emailParts[0].charAt(0).toUpperCase() + emailParts[0].slice(1) + ' ' + 
                   emailParts[1].charAt(0).toUpperCase() + emailParts[1].slice(1);
        }
        
        data.currentUser = {
            email: email,
            name: name
        };
        
        const btn = this.querySelector('button');
        const originalHTML = btn.innerHTML;
        const originalBg = btn.style.background;
        
        btn.innerHTML = '<i class="fas fa-check"></i> Connecté!';
        btn.style.background = '#20c997';
        
        setTimeout(() => {
            alert('Connecté avec succès !');
            hideModals();
            updateUserDisplay();
            btn.innerHTML = originalHTML;
            btn.style.background = originalBg;
        }, 1000);
    };
    
    // faire l'ajout du produit
    document.getElementById('product-form').onsubmit = function(e) {
        e.preventDefault();
        
        if (!data.currentUser) {
            alert('Connectez-vous d\'abord');
            showModal('login');
            return;
        }
        
        const file = document.getElementById('product-image').files[0];
        if (!file) {
            alert('Veuillez ajouter une image');
            return;
        }
        
        const productName = document.getElementById('product-name').value;
        const instagram = document.getElementById('product-instagram').value;
        const description = document.getElementById('product-description').value;
        const category = document.getElementById('category-select').value;
        
        if (!category) {
            alert('Veuillez sélectionner une catégorie');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const newProduct = {
                id: Date.now(),
                name: productName,
                instagram: instagram,
                image: e.target.result,
                description: description,
                category: category,
                seller: data.currentUser.name,
                date: new Date().toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric'
                })
            };
            
            data.products.push(newProduct);
            localStorage.setItem('esen_products', JSON.stringify(data.products));
            
            const btn = document.querySelector('#product-form button');
            const originalHTML = btn.innerHTML;
            const originalBg = btn.style.background;
            
            btn.innerHTML = '<i class="fas fa-check"></i> Ajouté!';
            btn.style.background = '#20c997';
            
            setTimeout(() => {
                alert('Produit ajouté avec succès !');
                hideModals();
                
                // réinitialiser le formulaire
                document.getElementById('product-form').reset();
                
                btn.innerHTML = originalHTML;
                btn.style.background = originalBg;
                
                // si on est sur une page catégorie, recharger
                const currentPage = document.querySelector('.page.active').id;
                if (currentPage === 'category-page') {
                    const catElement = document.getElementById('cat-name');
                    if (catElement && catElement.dataset.categoryId) {
                        openCategory(catElement.dataset.categoryId);
                    }
                }
            }, 1000);
        };
        
        reader.readAsDataURL(file);
    };
    
    // fermer les modals en cliquant en dehors
    document.querySelectorAll('.modal').forEach(m => {
        m.onclick = function(e) {
            if (e.target === this) hideModals();
        };
    });
    
    // empêcher la fermeture du modal en cliquant à l'intérieur
    document.querySelectorAll('.modal-content').forEach(content => {
        content.onclick = function(e) {
            e.stopPropagation();
        };
    });
}
