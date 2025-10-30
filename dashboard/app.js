// Données détaillées des opportunités
const opportunitiesData = {
    'maurice': {
        title: '🇲🇺 Featured snippet "all inclusive Maurice 2026"',
        category: 'SEO',
        roi: 420,
        summary: 'Opportunité de capturer le featured snippet sur une requête à fort volume avec faible concurrence',

        analysis: {
            'Position actuelle': 3,
            'Position cible': 0,
            'Recherches/mois': '18.2K',
            'CPC': '2.45€',
            'Difficulté': '38/100',
            'Tendance': '+47% sur 6 mois'
        },

        competitors: [
            { name: 'Pierre & Vacances', position: 1, score: 78 },
            { name: 'Booking.com', position: 2, score: 82 },
            { name: 'Club Med', position: 3, score: 71 },
            { name: 'Marmara', position: 5, score: 65 }
        ],

        actionPlan: [
            {
                step: 1,
                title: 'Optimisation contenu existant',
                tasks: [
                    'Restructurer la page avec balises FAQ Schema',
                    'Ajouter tableau comparatif des destinations',
                    'Intégrer 5-7 questions fréquentes',
                    'Optimiser meta description (155 caractères)'
                ],
                duration: '2 jours',
                owner: 'Équipe SEO'
            },
            {
                step: 2,
                title: 'Enrichissement sémantique',
                tasks: [
                    'Créer cluster de contenu autour de Maurice',
                    'Ajouter 3 articles satellites (activités, hébergement, saison)',
                    'Netlinking interne vers page principale',
                    'Optimiser images avec Alt text descriptifs'
                ],
                duration: '1 jour',
                owner: 'Rédaction web'
            },
            {
                step: 3,
                title: 'Backlinks de qualité',
                tasks: [
                    'Guest post sur 2 blogs voyage (DR 40+)',
                    'Collaboration influenceurs (lien naturel)',
                    'Mention dans guides destination',
                    'Relations presse digitale'
                ],
                duration: '5-7 jours',
                owner: 'RP & Partenariats'
            }
        ],

        projections: {
            'Semaine 1': { position: 3, traffic: 850, conversions: 21 },
            'Semaine 2': { position: 2, traffic: 1840, conversions: 46 },
            'Semaine 3': { position: 1, traffic: 3640, conversions: 91 },
            'Semaine 4': { position: 0, traffic: 5460, conversions: 137 }
        },

        kpis: [
            { name: 'Position moyenne', target: 0, current: 3 },
            { name: 'CTR organique', target: '12.5%', current: '4.2%' },
            { name: 'Trafic mensuel', target: '18.2K', current: '3.4K' },
            { name: 'Taux conversion', target: '2.8%', current: '2.5%' },
            { name: 'Réservations/mois', target: 510, current: 85 }
        ],

        risks: [
            { risk: 'Mise à jour algorithme Google', probability: 'Faible', mitigation: 'Diversification des sources de trafic' },
            { risk: 'Contre-offensive concurrents', probability: 'Moyenne', mitigation: 'Monitoring quotidien + réactivité' },
            { risk: 'Saisonnalité', probability: 'Élevée', mitigation: 'Campagnes early-booking Q4' }
        ],

        resources: {
            budget: '1.200€',
            team: '2 SEO + 1 rédacteur + 1 dev',
            tools: 'Semrush, Ahrefs, Screaming Frog',
            timeline: '12 jours'
        }
    },

    'tiktok': {
        title: 'TikTok Ads - Cible 25-40 ans familles',
        category: 'Social Ads',
        roi: 385,
        summary: 'Opportunité de conquérir une audience familiale sur TikTok avec un CPM exceptionnellement bas',

        analysis: {
            'Audience FR': '2.4M utilisateurs',
            'CPM TikTok': '3.20€',
            'CPM Meta': '5.40€',
            'Économies': '40.7%',
            'Taux engagement': '8.2%',
            'Benchmark': '3.8%'
        },

        competitors: [
            { name: 'Pierre & Vacances', presence: 'Faible', budget: '~2K€/mois' },
            { name: 'TUI', presence: 'Absente', budget: '0€' },
            { name: 'Lookéa', presence: 'Moyenne', budget: '~5K€/mois' },
            { name: 'Club Med', presence: 'Faible', budget: '~1K€/mois' }
        ],

        actionPlan: [
            {
                step: 1,
                title: 'Création contenu vidéo',
                tasks: [
                    'Produire 5 vidéos natives 15-30s (famille heureuse)',
                    'Hook première seconde (enfants qui jouent)',
                    'Format vertical 9:16 optimisé mobile',
                    'Call-to-action clair (swipe up / lien bio)'
                ],
                duration: '3 jours',
                owner: 'Studio créatif'
            },
            {
                step: 2,
                title: 'Configuration campagnes',
                tasks: [
                    'Objectif : Conversions (réservations)',
                    'Ciblage : Parents 25-40 ans, CSP+, intérêts voyage',
                    'Budget : 8K€ réparti sur 30 jours',
                    'A/B testing 5 créas + 3 audiences'
                ],
                duration: '1 jour',
                owner: 'Media buyer'
            },
            {
                step: 3,
                title: 'Optimisation continue',
                tasks: [
                    'Monitoring quotidien des performances',
                    'Désactivation créas sous-performantes (CTR < 2%)',
                    'Scaling audiences gagnantes',
                    'Refresh créatifs toutes les 2 semaines'
                ],
                duration: 'Continu',
                owner: 'Performance marketing'
            }
        ],

        projections: {
            'Semaine 1': { spend: 2000, impressions: 625000, clicks: 12500, conversions: 35 },
            'Semaine 2': { spend: 2000, impressions: 625000, clicks: 13750, conversions: 42 },
            'Semaine 3': { spend: 2000, impressions: 625000, clicks: 15000, conversions: 48 },
            'Semaine 4': { spend: 2000, impressions: 625000, clicks: 16250, conversions: 54 }
        },

        kpis: [
            { name: 'CPM', target: '3.20€', current: 'N/A' },
            { name: 'CTR', target: '2.5%', current: 'N/A' },
            { name: 'CPC', target: '0.13€', current: 'N/A' },
            { name: 'Taux conversion', target: '3.2%', current: 'N/A' },
            { name: 'CPR (Coût/Résa)', target: '45€', current: 'N/A' }
        ],

        risks: [
            { risk: 'Fatigue créative rapide', probability: 'Élevée', mitigation: 'Production continue de nouvelles vidéos' },
            { risk: 'Audience peu qualifiée', probability: 'Moyenne', mitigation: 'Affinement ciblage via données 1st party' },
            { risk: 'Hausse CPM en haute saison', probability: 'Moyenne', mitigation: 'Enchères plafonnées + diversification canaux' }
        ],

        resources: {
            budget: '8.000€/mois',
            team: '1 media buyer + 1 créatif vidéo',
            tools: 'TikTok Ads Manager, CapCut',
            timeline: '7 jours (setup + lancement)'
        }
    },

    'greece': {
        title: '🇬🇷 Google Performance Max - Grèce été 2026',
        category: 'SEA',
        roi: 295,
        summary: 'Profiter des CPCs bas en early booking pour maximiser les réservations été 2026',

        analysis: {
            'CPC actuel': '0.87€',
            'CPC haute saison': '2.40€',
            'Économies': '63.8%',
            'Volume recherches': '27.4K',
            'Concurrence': 'Moyenne',
            'Saisonnalité': 'Pic mars-juin'
        },

        competitors: [
            { name: 'Booking.com', adStrength: 'Excellent', estBudget: '45K€/mois' },
            { name: 'Pierre & Vacances', adStrength: 'Bon', estBudget: '18K€/mois' },
            { name: 'TUI', adStrength: 'Moyen', estBudget: '12K€/mois' },
            { name: 'Club Med', adStrength: 'Faible', estBudget: '5K€/mois' }
        ],

        actionPlan: [
            {
                step: 1,
                title: 'Configuration Performance Max',
                tasks: [
                    'Créer campagne PMAX avec objectif Conversions',
                    'Budget quotidien : 500€ (15K€/mois)',
                    'Stratégie enchères : Maximiser conversions',
                    'Ciblage : France + Belgique + Suisse'
                ],
                duration: '1 jour',
                owner: 'Google Ads specialist'
            },
            {
                step: 2,
                title: 'Asset groups optimisés',
                tasks: [
                    'Uploader 15 images haute qualité (destinations Grèce)',
                    'Créer 5 vidéos courtes (15-30s)',
                    '15 titres + 4 descriptions par destination',
                    'Extensions : avis, prix, promotions, liens annexes'
                ],
                duration: '2 jours',
                owner: 'Créatif + Copywriter'
            },
            {
                step: 3,
                title: 'Signals & Audiences',
                tasks: [
                    'Audiences personnalisées : visiteurs site 30j',
                    'Données 1st party : clients passés Grèce',
                    'Centres d\'intérêt : voyage famille, luxe accessible',
                    'Exclusions : audiences non-qualifiées'
                ],
                duration: '1 jour',
                owner: 'Data analyst'
            },
            {
                step: 4,
                title: 'Optimisation landing pages',
                tasks: [
                    'Pages dédiées par destination (Kos, Crète, Santorin)',
                    'Offre early booking visible (bandeau -20%)',
                    'Social proof : avis clients 5★',
                    'CTA multiples + formulaire simplifié'
                ],
                duration: '3 jours',
                owner: 'CRO + Dev'
            }
        ],

        projections: {
            'Mois 1': { spend: 15000, clicks: 17241, conversions: 168, revenue: 403200 },
            'Mois 2': { spend: 15000, clicks: 18965, conversions: 195, revenue: 468000 },
            'Mois 3': { spend: 15000, clicks: 20862, conversions: 229, revenue: 549600 }
        },

        kpis: [
            { name: 'CPC moyen', target: '0.87€', current: 'N/A' },
            { name: 'Taux conversion', target: '1.2%', current: 'N/A' },
            { name: 'CPR (Coût/Résa)', target: '89€', current: '187€' },
            { name: 'ROAS', target: '27:1', current: '12:1' },
            { name: 'Quality Score', target: '8/10', current: '6/10' }
        ],

        risks: [
            { risk: 'Hausse CPCs en haute saison', probability: 'Élevée', mitigation: 'Lancement anticipé + budget progressive' },
            { risk: 'Concurrence accrue Q2', probability: 'Élevée', mitigation: 'Positionnement différenciant (all-inclusive luxe)' },
            { risk: 'Taux conversion insuffisant', probability: 'Moyenne', mitigation: 'A/B testing landing pages + offres' }
        ],

        resources: {
            budget: '15.000€/mois (3 mois)',
            team: '1 Google Ads expert + 1 CRO + 1 créatif',
            tools: 'Google Ads, Google Analytics 4, Optimize',
            timeline: '10 jours (setup complet)'
        }
    }
};

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    animateMetrics();
    console.log('Dashboard NexInsight Pro chargé avec succès!');
});

// Fonctions de navigation
function switchTab(tabName) {
    // Retirer la classe active de tous les contenus et onglets
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Activer le contenu et l'onglet sélectionnés
    document.getElementById(tabName).classList.add('active');

    // Trouver l'onglet correspondant et l'activer
    document.querySelectorAll('.tab').forEach(tab => {
        if (tab.textContent.toLowerCase().includes(tabName.substring(0, 5))) {
            tab.classList.add('active');
        }
    });
}

// Filtres opportunités
function filterOpportunities() {
    const searchTerm = document.getElementById('searchOpportunities').value.toLowerCase();
    const items = document.querySelectorAll('.opportunity-item');

    items.forEach(item => {
        const title = item.querySelector('.opportunity-title').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

function filterByCategory(category) {
    const items = document.querySelectorAll('.opportunity-item');
    const buttons = document.querySelectorAll('.filters-bar .filter-btn');

    // Retirer la classe active de tous les boutons
    buttons.forEach(btn => btn.classList.remove('active'));

    // Ajouter la classe active au bouton cliqué
    event.target.classList.add('active');

    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

function sortByROI() {
    const container = document.getElementById('opportunitiesList');
    const items = Array.from(container.querySelectorAll('.opportunity-item'));

    items.sort((a, b) => {
        return parseInt(b.dataset.roi) - parseInt(a.dataset.roi);
    });

    items.forEach(item => container.appendChild(item));
    showNotification('Opportunités triées par ROI!', 'success');
}

// Modales
function openOpportunityDetail(opportunityId = 'maurice') {
    const modal = document.getElementById('opportunityModal');
    const content = document.getElementById('opportunityDetailContent');
    const data = opportunitiesData[opportunityId];

    modal.classList.add('active');
    content.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

    setTimeout(() => {
        content.innerHTML = generateOpportunityDetailHTML(data);
    }, 800);
}

function generateOpportunityDetailHTML(data) {
    return `
        <div style="background: linear-gradient(135deg, rgba(0, 0, 255, 0.05), rgba(0, 51, 255, 0.05)); padding: 25px; border-radius: 16px; margin-bottom: 30px; border-left: 4px solid var(--primary);">
            <h3 style="color: var(--primary); margin-bottom: 15px; font-size: 1.5rem;">${data.title}</h3>
            <div style="display: flex; gap: 15px; margin-bottom: 15px; flex-wrap: wrap;">
                <span class="badge badge-info">${data.category}</span>
                <span class="roi-badge">ROI: ${data.roi}%</span>
            </div>
            <p style="font-size: 1.05rem; color: var(--gray-700); line-height: 1.7;">${data.summary}</p>
        </div>

        <!-- Analyse comparative -->
        <div style="margin-bottom: 35px;">
            <h3 style="color: var(--gray-900); margin-bottom: 20px; font-size: 1.3rem;">
                📊 Analyse de marché
            </h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 25px;">
                ${Object.entries(data.analysis).map(([key, value]) => `
                    <div style="background: var(--gray-50); padding: 20px; border-radius: 12px; text-align: center;">
                        <div style="font-size: 1.8rem; font-weight: 700; color: var(--primary); margin-bottom: 8px;">${value}</div>
                        <div style="font-size: 0.85rem; color: var(--gray-600);">${key}</div>
                    </div>
                `).join('')}
            </div>

            <h4 style="color: var(--gray-800); margin: 25px 0 15px; font-size: 1.1rem;">🏆 Positionnement concurrentiel</h4>
            <div style="background: white; border: 2px solid var(--gray-200); border-radius: 12px; overflow: hidden;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead style="background: var(--gray-100);">
                        <tr>
                            <th style="padding: 15px; text-align: left; font-weight: 600; color: var(--gray-700);">Concurrent</th>
                            <th style="padding: 15px; text-align: center; font-weight: 600; color: var(--gray-700);">${data.competitors[0].position !== undefined ? 'Position' : 'Présence'}</th>
                            <th style="padding: 15px; text-align: center; font-weight: 600; color: var(--gray-700);">${data.competitors[0].score !== undefined ? 'Score' : 'Budget estimé'}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.competitors.map(comp => `
                            <tr style="border-bottom: 1px solid var(--gray-100);">
                                <td style="padding: 15px; font-weight: 600;">${comp.name}</td>
                                <td style="padding: 15px; text-align: center;">${comp.position !== undefined ? '#' + comp.position : comp.presence || comp.adStrength}</td>
                                <td style="padding: 15px; text-align: center; color: var(--primary); font-weight: 700;">${comp.score !== undefined ? comp.score + '/100' : comp.budget || comp.estBudget}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Plan d'action -->
        <div style="margin-bottom: 35px;">
            <h3 style="color: var(--gray-900); margin-bottom: 20px; font-size: 1.3rem;">
                🚀 Plan d'action détaillé
            </h3>
            ${data.actionPlan.map((phase, idx) => `
                <div style="background: ${idx % 2 === 0 ? 'var(--gray-50)' : 'white'}; padding: 25px; border-radius: 12px; margin-bottom: 20px; border-left: 4px solid var(--primary);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; flex-wrap: wrap; gap: 10px;">
                        <h4 style="color: var(--primary); font-size: 1.1rem; font-weight: 700;">
                            Étape ${phase.step} : ${phase.title}
                        </h4>
                        <div style="display: flex; gap: 15px; font-size: 0.9rem; color: var(--gray-600);">
                            <span>⏱️ ${phase.duration}</span>
                            <span>👤 ${phase.owner}</span>
                        </div>
                    </div>
                    <ul style="list-style: none; padding: 0; margin: 0;">
                        ${phase.tasks.map(task => `
                            <li style="padding: 10px 0; padding-left: 25px; position: relative; color: var(--gray-700);">
                                <span style="position: absolute; left: 0; color: var(--success);">✓</span>
                                ${task}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `).join('')}
        </div>

        <!-- Projections -->
        <div style="margin-bottom: 35px;">
            <h3 style="color: var(--gray-900); margin-bottom: 20px; font-size: 1.3rem;">
                📈 Projections & Performance attendue
            </h3>
            <div style="background: var(--gray-50); padding: 25px; border-radius: 12px; overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="border-bottom: 2px solid var(--gray-200);">
                            <th style="padding: 12px; text-align: left; color: var(--gray-700);">Période</th>
                            ${Object.keys(data.projections[Object.keys(data.projections)[0]]).map(key => `
                                <th style="padding: 12px; text-align: center; color: var(--gray-700);">${key.charAt(0).toUpperCase() + key.slice(1)}</th>
                            `).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${Object.entries(data.projections).map(([period, values]) => `
                            <tr style="border-bottom: 1px solid var(--gray-200);">
                                <td style="padding: 12px; font-weight: 600;">${period}</td>
                                ${Object.values(values).map(value => `
                                    <td style="padding: 12px; text-align: center; color: var(--primary); font-weight: 600;">${typeof value === 'number' ? value.toLocaleString() : value}</td>
                                `).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- KPIs -->
        <div style="margin-bottom: 35px;">
            <h3 style="color: var(--gray-900); margin-bottom: 20px; font-size: 1.3rem;">
                🎯 KPIs à suivre
            </h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                ${data.kpis.map(kpi => `
                    <div style="background: white; border: 2px solid var(--gray-200); padding: 20px; border-radius: 12px; text-align: center;">
                        <div style="font-size: 0.85rem; color: var(--gray-600); margin-bottom: 8px;">${kpi.name}</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--success); margin-bottom: 5px;">${kpi.target}</div>
                        <div style="font-size: 0.8rem; color: var(--gray-500);">Actuel: ${kpi.current}</div>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Risques -->
        <div style="margin-bottom: 35px;">
            <h3 style="color: var(--gray-900); margin-bottom: 20px; font-size: 1.3rem;">
                ⚠️ Analyse des risques
            </h3>
            ${data.risks.map(risk => {
                const colorMap = {
                    'Élevée': { bg: 'rgba(239, 68, 68, 0.05)', border: 'var(--danger)', badge: 'var(--danger)' },
                    'Moyenne': { bg: 'rgba(245, 158, 11, 0.05)', border: 'var(--warning)', badge: 'var(--warning)' },
                    'Faible': { bg: 'rgba(34, 197, 94, 0.05)', border: 'var(--success)', badge: 'var(--success)' }
                };
                const colors = colorMap[risk.probability];
                return `
                    <div style="background: ${colors.bg}; border: 2px solid ${colors.border}; padding: 20px; border-radius: 12px; margin-bottom: 15px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 10px;">
                            <strong style="color: var(--gray-900);">${risk.risk}</strong>
                            <span style="background: ${colors.badge}; color: white; padding: 4px 12px; border-radius: 12px; font-size: 0.8rem; font-weight: 600;">
                                Probabilité: ${risk.probability}
                            </span>
                        </div>
                        <div style="color: var(--gray-700);">
                            <strong>Mitigation:</strong> ${risk.mitigation}
                        </div>
                    </div>
                `;
            }).join('')}
        </div>

        <!-- Ressources -->
        <div style="background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.1)); border: 2px solid var(--success); border-radius: 12px; padding: 25px;">
            <h3 style="color: var(--success); margin-bottom: 20px; font-size: 1.3rem;">
                💼 Ressources nécessaires
            </h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px;">
                <div>
                    <div style="font-size: 0.85rem; color: var(--gray-600); margin-bottom: 5px;">💰 Budget</div>
                    <div style="font-size: 1.3rem; font-weight: 700; color: var(--gray-900);">${data.resources.budget}</div>
                </div>
                <div>
                    <div style="font-size: 0.85rem; color: var(--gray-600); margin-bottom: 5px;">👥 Équipe</div>
                    <div style="font-size: 1rem; font-weight: 600; color: var(--gray-900);">${data.resources.team}</div>
                </div>
                <div>
                    <div style="font-size: 0.85rem; color: var(--gray-600); margin-bottom: 5px;">🔧 Outils</div>
                    <div style="font-size: 1rem; font-weight: 600; color: var(--gray-900);">${data.resources.tools}</div>
                </div>
                <div>
                    <div style="font-size: 0.85rem; color: var(--gray-600); margin-bottom: 5px;">⏰ Timeline</div>
                    <div style="font-size: 1.3rem; font-weight: 700; color: var(--gray-900);">${data.resources.timeline}</div>
                </div>
            </div>
        </div>

        <!-- Boutons d'action -->
        <div style="display: flex; gap: 15px; margin-top: 30px; flex-wrap: wrap;">
            <button class="btn btn-primary" style="flex: 1; min-width: 200px;" onclick="showNotification('Plan d\\'action téléchargé!', 'success')">
                ⬇️ Télécharger le plan complet
            </button>
            <button class="btn btn-primary" style="flex: 1; min-width: 200px;" onclick="showNotification('Brief envoyé à l\\'équipe!', 'success')">
                ✉️ Envoyer brief à l'équipe
            </button>
            <button class="btn btn-outline" style="min-width: 150px;" onclick="showNotification('Ajouté au planning!', 'success')">
                📅 Planifier
            </button>
        </div>
    `;
}

function openROICalculator() {
    document.getElementById('roiModal').classList.add('active');
    calculateROI();
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Calculateur ROI
function calculateROI() {
    const budget = parseFloat(document.getElementById('roiBudget').value) || 0;
    const conversion = parseFloat(document.getElementById('roiConversion').value) || 0;
    const avgValue = parseFloat(document.getElementById('roiAvgValue').value) || 0;
    const duration = parseFloat(document.getElementById('roiDuration').value) || 1;

    const bookings = Math.round((budget * (conversion / 100)) / 100);
    const revenue = bookings * avgValue;
    const roi = ((revenue - budget) / budget) * 100;

    document.getElementById('roiValue').textContent = `+${Math.round(roi)}%`;
    document.getElementById('roiRevenue').textContent = `${(revenue / 1000).toFixed(1)}K€`;
    document.getElementById('roiBookings').textContent = bookings;
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;

    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
        <div class="notification-content">
            <div class="notification-title">${type === 'success' ? 'Succès' : 'Information'}</div>
            <div class="notification-message">${message}</div>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.4s ease reverse';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Animation des métriques
function animateMetrics() {
    const progressBars = document.querySelectorAll('.metric-progress-bar');
    setTimeout(() => {
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => bar.style.width = width, 100);
        });
    }, 300);
}

// Initialisation des graphiques
function initCharts() {
    // Graphique opportunités
    const oppCtx = document.getElementById('opportunitiesChart');
    if (oppCtx) {
        new Chart(oppCtx, {
            type: 'bar',
            data: {
                labels: ['SEO', 'SEA', 'Social Ads', 'Display', 'Affiliation'],
                datasets: [{
                    label: 'Opportunités détectées',
                    data: [45, 38, 32, 18, 10],
                    backgroundColor: 'rgba(0, 0, 255, 0.7)',
                    borderColor: 'rgb(0, 0, 255)',
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' }
                    }
                }
            }
        });
    }

    // Graphique influenceurs
    const infCtx = document.getElementById('influencerChart');
    if (infCtx) {
        new Chart(infCtx, {
            type: 'doughnut',
            data: {
                labels: ['Famille', 'Solo Travel', 'Sports', 'Lifestyle', 'Food'],
                datasets: [{
                    data: [18, 12, 10, 8, 4],
                    backgroundColor: [
                        'rgba(0, 0, 255, 0.8)',
                        'rgba(34, 197, 94, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(239, 68, 68, 0.8)',
                        'rgba(139, 92, 246, 0.8)'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Graphique sentiment
    const sentCtx = document.getElementById('sentimentChart');
    if (sentCtx) {
        new Chart(sentCtx, {
            type: 'line',
            data: {
                labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
                datasets: [{
                    label: 'Score sentiment',
                    data: [89, 91, 93, 94],
                    borderColor: 'rgb(0, 0, 255)',
                    backgroundColor: 'rgba(0, 0, 255, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 85,
                        max: 100,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' }
                    }
                }
            }
        });
    }

    // Graphique allocation média
    const mediaCtx = document.getElementById('mediaChart');
    if (mediaCtx) {
        new Chart(mediaCtx, {
            type: 'bar',
            data: {
                labels: ['Google Ads', 'Meta', 'TikTok', 'Display', 'YouTube', 'Affiliation'],
                datasets: [
                    {
                        label: 'Actuel',
                        data: [35, 28, 8, 18, 7, 4],
                        backgroundColor: 'rgba(203, 213, 225, 0.7)',
                        borderRadius: 6
                    },
                    {
                        label: 'Optimisé',
                        data: [40, 25, 15.5, 9, 7, 3.5],
                        backgroundColor: 'rgba(0, 0, 255, 0.7)',
                        borderRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' }
                    }
                }
            }
        });
    }

    // Graphique contenus
    const contentCtx = document.getElementById('contentChart');
    if (contentCtx) {
        new Chart(contentCtx, {
            type: 'radar',
            data: {
                labels: ['SEO', 'Social', 'Email', 'Ads', 'Blog', 'Video'],
                datasets: [{
                    label: 'Performance contenus',
                    data: [85, 92, 78, 88, 75, 90],
                    backgroundColor: 'rgba(0, 0, 255, 0.2)',
                    borderColor: 'rgb(0, 0, 255)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgb(0, 0, 255)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(0, 0, 255)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { stepSize: 20 }
                    }
                }
            }
        });
    }
}

function toggleComparison() {
    showNotification('Comparaison période activée!', 'success');
}

// Fermer modales en cliquant en dehors
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}
