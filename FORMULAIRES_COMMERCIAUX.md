# Templates de Formulaires Commerciaux - ino-service.ai

## 📋 Vue d'ensemble

Ce document contient tous les formulaires essentiels pour la qualification, le suivi et la conversion des prospects.

---

## 1. FORMULAIRE DE CONTACT SITE WEB

### Version courte (Homepage)
**Objectif** : Maximiser les conversions avec friction minimale

```html
<!-- À intégrer sur ino-service.ai -->

<form id="contact-rapide">
  <h3>🚀 Démo gratuite en 15 minutes</h3>

  <input type="text" name="prenom" placeholder="Prénom *" required>
  <input type="text" name="nom" placeholder="Nom *" required>
  <input type="email" name="email" placeholder="Email professionnel *" required>
  <input type="tel" name="telephone" placeholder="Téléphone *" required>
  <input type="text" name="entreprise" placeholder="Entreprise *" required>

  <select name="interet" required>
    <option value="">Vous êtes intéressé par... *</option>
    <option value="chatbot">Chatbot IA</option>
    <option value="agent-virtuel">Agent virtuel</option>
    <option value="automatisation">Automatisation de processus</option>
    <option value="autre">Autre / Conseil</option>
  </select>

  <button type="submit">Obtenir ma démo gratuite →</button>

  <p class="reassurance">✓ Sans engagement  ✓ Réponse sous 1h  ✓ 200+ clients satisfaits</p>
</form>
```

**Auto-répondeur email immédiat** :
```
Objet : ✅ Votre démo est confirmée - ino-service.ai

Bonjour [Prénom],

Merci pour votre demande ! 🎉

Un membre de notre équipe vous contactera dans les prochaines heures
pour planifier votre démo personnalisée de 15 minutes.

En attendant, découvrez comment nos clients utilisent nos solutions :

🎬 Vidéo : Comment [Entreprise X] a réduit ses coûts de 50%
👉 [lien vers case study]

📊 Calculateur : Estimez votre ROI en 2 minutes
👉 ino-service.ai/calculateur-roi

Des questions ? Répondez directement à cet email.

À très vite !

L'équipe ino-service.ai
contact@ino-service.ai | +33 X XX XX XX XX
```

---

## 2. FORMULAIRE DE QUALIFICATION APPROFONDIE

### À utiliser pendant l'appel découverte

```markdown
# FICHE QUALIFICATION PROSPECT

**Date** : ___/___/_____
**Commercial** : ________________
**Durée échange** : _____ min

---

## INFORMATIONS ENTREPRISE

**Nom entreprise** : _______________________________
**Secteur d'activité** : _______________________________
**Taille** :
  [ ] 1-10 employés   [ ] 11-50   [ ] 51-200   [ ] 201-500   [ ] 500+

**Site web** : _______________________________
**CA annuel estimé** : _______________________________
**Présence internationale** : [ ] Oui  [ ] Non

---

## CONTACT PRINCIPAL

**Nom complet** : _______________________________
**Fonction/Poste** : _______________________________
**Email** : _______________________________
**Téléphone** : _______________________________
**LinkedIn** : _______________________________

**Est-il le décideur final ?** [ ] Oui  [ ] Non
**Si non, qui décide ?** _______________________________

---

## BESOINS ET DOULEURS

**1. Quel est le problème principal à résoudre ?**
_________________________________________________________________
_________________________________________________________________

**2. Impact actuel du problème (chiffres si possible) :**
- Volume demandes/mois : ________________
- Coût actuel support : ________________€/mois
- Temps moyen de réponse : ________________
- Taux satisfaction client : ________________%
- Perte CA estimée : ________________€/mois

**3. Solutions déjà testées ?**
[ ] Chatbot basique (lequel : _______________)
[ ] Autre outil IA (lequel : _______________)
[ ] Process manuels uniquement
[ ] Rien pour l'instant

**Pourquoi ça n'a pas fonctionné ?**
_________________________________________________________________

---

## SOLUTION SOUHAITÉE

**Produit(s) d'intérêt** :
[ ] Chatbot IA
[ ] Agent virtuel
[ ] Automatisation processus
[ ] Solution sur-mesure

**Cas d'usage prioritaire** :
[ ] Support client 24/7
[ ] Qualification de leads
[ ] Prise de RDV automatique
[ ] Traitement emails
[ ] Analyse de données
[ ] Autre : _______________________________

**Canaux souhaités** :
[ ] Site web
[ ] WhatsApp Business
[ ] Facebook Messenger
[ ] Email
[ ] Téléphone/VoIP
[ ] Autre : _______________________________

---

## TIMING & BUDGET

**Urgence du projet** :
[ ] Critique (< 1 mois)
[ ] Important (1-3 mois)
[ ] Exploratoire (> 3 mois)
[ ] Pas de deadline précise

**Budget alloué** :
[ ] < 500€/mois
[ ] 500-1000€/mois
[ ] 1000-2000€/mois
[ ] 2000-5000€/mois
[ ] > 5000€/mois
[ ] Budget non défini

**Qui valide le budget ?**
_______________________________

---

## PROCESSUS DÉCISION

**Autres personnes impliquées** :
1. _______________________________ (Rôle : _______________)
2. _______________________________ (Rôle : _______________)
3. _______________________________ (Rôle : _______________)

**Étapes de validation** :
[ ] Démo technique
[ ] Pilot/POC
[ ] Validation budgétaire
[ ] Approbation direction
[ ] Comité de décision
[ ] Autre : _______________________________

---

## SCORING PROSPECT

**Scoring BANT** (sur 5 pour chaque critère) :

- **Budget** : ⭐ ___/5
  (5 = budget confirmé, 1 = pas de budget)

- **Authority** : ⭐ ___/5
  (5 = décideur direct, 1 = pas de pouvoir)

- **Need** : ⭐ ___/5
  (5 = douleur critique, 1 = curiosité)

- **Timing** : ⭐ ___/5
  (5 = urgent < 1 mois, 1 = pas de deadline)

**SCORE TOTAL : ___/20**

**Qualification** :
- [ ] 🔥 HOT (16-20) → Proposition immédiate
- [ ] 🟠 WARM (11-15) → Démo + nurturing
- [ ] ❄️ COLD (6-10) → Nurturing long terme
- [ ] ❌ Non qualifié (< 6) → Disqualifier

---

## PROCHAINES ÉTAPES

**Actions convenues** :
[ ] Envoyer documentation
[ ] Planifier démo (date : ___/___/___ à ___h___)
[ ] Envoyer proposition commerciale (deadline : ___/___/___)
[ ] Organiser réunion avec décideurs
[ ] Lancer pilot gratuit 30 jours
[ ] Autre : _______________________________

**Date follow-up** : ___/___/_____

---

## NOTES COMPLÉMENTAIRES

_________________________________________________________________
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________

---

**Probabilité de closing** : ____%
**Valeur estimée contrat** : ___________€

**Commercial** : ________________ (Signature)
```

---

## 3. FORMULAIRE POST-DÉMO

### Email automatique après la démo

```
Objet : 🎯 Merci pour votre participation - Récapitulatif & Prochaines étapes

Bonjour [Prénom],

Merci d'avoir pris le temps pour notre démo aujourd'hui !

Voici un récapitulatif de ce que nous avons vu ensemble :

✅ Votre besoin principal : [résumer en 1 phrase]
✅ Solution proposée : [Chatbot IA / Agent virtuel / Automatisation]
✅ Bénéfices attendus :
   • Réduction de [X]% des coûts support
   • Gain de [Y] heures par semaine
   • ROI estimé en [Z] mois

📎 Documents joints :
- Proposition commerciale personnalisée (PDF)
- Cas client similaire : [Entreprise du même secteur]
- Guide de déploiement (4 semaines)

---

🚀 OFFRE SPÉCIALE DÉMO :

Pour aller plus loin, je vous propose :

🎁 PILOT GRATUIT 30 JOURS
   → Testez la solution sans engagement
   → Setup complet offert (valeur 1500€)
   → Support dédié inclus

⏰ Cette offre est valable jusqu'au [Date J+7]

---

📅 PROCHAINES ÉTAPES :

Choisissez l'option qui vous convient :

[ Option A ] Je lance le pilot gratuit maintenant
👉 Réservez votre créneau : [Lien Calendly]

[ Option B ] J'ai des questions avant de décider
👉 Appelez-moi directement : [Téléphone]

[ Option C ] Je dois en parler avec mon équipe
👉 Quand puis-je vous rappeler ? Répondez à cet email

---

💡 En attendant, téléchargez notre guide gratuit :
"7 étapes pour automatiser votre support client avec succès"
👉 [Lien vers guide PDF]

Des questions ? Je reste disponible !

Cordialement,

[Nom Commercial]
[Titre]
ino-service.ai
📞 [Téléphone]
📧 [Email]
🔗 [LinkedIn]

P.S. : Plus de 200 entreprises nous font déjà confiance.
Rejoignez-les ! 🚀
```

---

## 4. FORMULAIRE DE SUIVI PIPELINE

### Tableau de bord commercial (Google Sheets / Excel)

```
| ID Lead | Date Contact | Entreprise | Contact | Fonction | Téléphone | Email | Statut | Produit Intérêt | Score BANT | Valeur Estimée | Proba % | Dernière Action | Prochaine Action | Date Follow-up | Commercial Assigné | Notes |
|---------|--------------|------------|---------|----------|-----------|-------|--------|-----------------|------------|----------------|---------|-----------------|------------------|----------------|-------------------|-------|
| L001 | 01/12/2024 | Entreprise A | Jean Dupont | DG | +33... | jean@... | Démo planifiée | Chatbot | 18/20 | 8,400€ | 80% | Envoi proposition | Appel closing | 05/12/2024 | Marie | Très intéressé |
| L002 | 01/12/2024 | Entreprise B | Sophie Martin | Dir. Marketing | +33... | sophie@... | Qualification | Agent virtuel | 12/20 | 10,800€ | 40% | Premier contact | Planifier démo | 03/12/2024 | Pierre | Budget à confirmer |
```

**Statuts possibles** :
1. Nouveau lead
2. Contacté
3. Qualifié
4. Démo planifiée
5. Démo réalisée
6. Proposition envoyée
7. Négociation
8. Closing
9. Gagné ✅
10. Perdu ❌
11. Reporté

---

## 5. CHECKLIST PRÉ-APPEL COMMERCIAL

```markdown
# ☎️ CHECKLIST AVANT CHAQUE APPEL

**Prospect** : _______________________________
**Date/Heure** : ___/___/___ à ___h___

---

## PRÉPARATION (5 minutes)

[ ] Consulter le site web du prospect
[ ] Vérifier leur présence sur réseaux sociaux
[ ] Lire les avis clients (Google, Trustpilot)
[ ] Identifier 1-2 points de personnalisation
[ ] Préparer 3 questions de découverte
[ ] Avoir le calculateur ROI ouvert
[ ] Calendly prêt pour planifier démo

---

## OBJECTIF DE L'APPEL

[ ] Qualifier le besoin
[ ] Planifier une démo
[ ] Envoyer documentation
[ ] Autre : _______________________________

---

## POINTS CLÉS À ABORDER

1. _______________________________
2. _______________________________
3. _______________________________

---

## APRÈS L'APPEL (immédiat)

[ ] Mettre à jour CRM
[ ] Envoyer email de suivi (dans l'heure)
[ ] Planifier prochaine action
[ ] Noter objections rencontrées
[ ] Partager insights avec l'équipe
```

---

## 6. EMAIL DE RELANCE (si pas de réponse)

### Séquence de 3 relances

**RELANCE 1** (J+3 après premier contact)
```
Objet : Re : Démo ino-service.ai - [Entreprise]

Bonjour [Prénom],

Je reviens vers vous concernant la démo que je vous avais proposée.

Je sais que vous êtes certainement très occupé.

Pour vous faire gagner du temps, j'ai préparé :

📹 Une vidéo de 3 minutes montrant notre solution en action
👉 [Lien vidéo personnalisée]

💰 Un calcul ROI pour [Entreprise] basé sur vos besoins
👉 Vous pourriez économiser environ [X]€/mois

Seriez-vous disponible 15 minutes cette semaine pour en discuter ?

Répondez simplement avec votre disponibilité (ex: "Jeudi 14h")
et je vous envoie le lien de visio.

Cordialement,
[Nom]
```

**RELANCE 2** (J+7 après premier contact)
```
Objet : [Prénom], avez-vous vu cette étude de cas ?

Bonjour [Prénom],

Je sais que vous receviez beaucoup d'emails...

Mais je voulais partager avec vous ce cas concret :

🏆 [Entreprise similaire] dans [même secteur] a :
   ✅ Réduit ses coûts support de 47%
   ✅ Amélioré sa satisfaction client de 35%
   ✅ Récupéré ROI en 4 mois

📄 Lire le cas complet : [Lien PDF]

Pensez-vous que cela pourrait vous intéresser ?

Simple "OUI" ou "NON" pour que je sache 🙂

[Nom]
```

**RELANCE 3** (J+14 après premier contact - dernière tentative)
```
Objet : [Prénom], je vous laisse tranquille après ça 🙂

Bonjour [Prénom],

C'est mon dernier email avant de clore votre dossier.

Je comprends que ce n'est peut-être pas la priorité en ce moment.

Une dernière question rapide :

Sur une échelle de 1 à 10, à quel point l'automatisation
de votre support client est-elle importante pour [Entreprise] ?

Si c'est > 7, je peux vous proposer un pilot gratuit de 30 jours
(sans CB, sans engagement).

Sinon, je vous laisse tranquille et on se recontacte dans 6 mois ? 🙂

À vous,
[Nom]

P.S. : Si vous n'êtes pas la bonne personne, pouvez-vous me
rediriger vers le bon contact ? Merci !
```

---

## 7. FORMULAIRE DE FEEDBACK PERDU

### Quand un prospect dit NON

```
Objet : Merci pour votre temps - Un dernier feedback ?

Bonjour [Prénom],

Je comprends que vous ayez décidé de ne pas aller plus loin
avec ino-service.ai pour le moment.

Pas de problème ! 🙂

Pour nous améliorer, pourriez-vous prendre 30 secondes pour
répondre à cette question :

**Quelle a été la principale raison de votre décision ?**

[ ] Prix trop élevé
[ ] Pas le bon timing
[ ] Solution pas adaptée à nos besoins
[ ] Choisi un concurrent (lequel : ________)
[ ] Projet annulé/reporté
[ ] Autre : _______________________________

👉 Répondre en 1 clic : [Lien Google Form]

Merci beaucoup et au plaisir d'échanger à l'avenir !

[Nom]

P.S. : Je vous ajoute à notre newsletter mensuelle (1 email/mois
avec tendances IA). Si vous ne souhaitez pas la recevoir,
cliquez ici : [Lien désabonnement]
```

---

## 8. SCRIPT DEMANDE DE TÉMOIGNAGE CLIENT

### Après succès du déploiement

```
Objet : 🎉 Félicitations pour vos résultats ! Une faveur ?

Bonjour [Prénom],

Ça fait maintenant [X semaines/mois] que vous utilisez notre
[chatbot/agent virtuel/automatisation].

Je vois que vous avez déjà :
✅ [Résultat 1 chiffré]
✅ [Résultat 2 chiffré]
✅ [Résultat 3 chiffré]

C'est génial ! 🎉

Votre succès pourrait aider d'autres entreprises dans votre
situation. Seriez-vous d'accord pour :

**Option 1** : Un témoignage écrit (5 min)
→ Je vous envoie 3 questions, vous répondez par email

**Option 2** : Une étude de cas complète (30 min)
→ Interview téléphonique, je rédige tout
→ Vous gardez un contrôle total avant publication

**Option 3** : Une vidéo témoignage (15 min)
→ On enregistre une visio décontractée
→ Montage professionnel inclus

En échange, je vous offre :
🎁 [Avantage : mois gratuit / fonctionnalité premium / upgrade]

Qu'en pensez-vous ?

Merci d'avance !

[Nom]
```

---

## 9. TABLEAU OBJECTIONS & RÉPONSES

### À avoir sous les yeux pendant les appels

| Objection | Réponse | Preuve |
|-----------|---------|--------|
| "C'est trop cher" | "Je comprends. Combien vous coûte actuellement le support client par mois ? Notre solution se paye généralement en 6-9 mois." | Montrer calcul ROI |
| "On n'a pas le budget" | "Justement, nos clients ont réduit leurs coûts de 40-60%. C'est un investissement qui génère des économies. Voulez-vous voir le calcul ?" | Case study avec chiffres |
| "C'est trop compliqué" | "Nos clients sont opérationnels en 3 semaines sans compétence technique. Nous gérons tout le setup. Voulez-vous voir une démo ?" | Vidéo onboarding 2 min |
| "Les clients préfèrent l'humain" | "Absolument ! C'est pourquoi 70% des questions simples vont au chatbot, libérant vos équipes pour les cas complexes. Meilleure expérience pour tous." | Étude satisfaction client |
| "On a déjà un chatbot" | "Super ! Quelle est votre taux de résolution actuel ? Nos clients passent de 40% à 75% avec notre IA. On peut comparer ?" | Benchmark concurrence |
| "Je dois réfléchir" | "Bien sûr ! Qu'est-ce qui vous ferait hésiter exactement ? Budget ? Timing ? Besoin de valider en interne ?" | Identifier vraie objection |
| "Envoyez-moi une doc" | "Pas de problème ! Pour vous envoyer les bonnes infos, 2 questions rapides : quel est votre principal défi support ? Et quel volume de demandes par jour ?" | Qualifier avant d'envoyer |
| "Rappelez-moi dans 3 mois" | "OK ! En attendant, je peux vous proposer un accès anticipé à notre calculateur ROI ? Comme ça vous aurez les chiffres pour votre budget." | Garder le contact |

---

## 10. INTÉGRATIONS RECOMMANDÉES

### Outils à connecter pour automatiser le suivi

**CRM** :
- HubSpot (formulaire → CRM automatique)
- Pipedrive (emails trackés)

**Calendrier** :
- Calendly (prise RDV automatique)
- Intégré dans signature email

**Email** :
- Lemlist / Mailshake (séquences automatisées)
- Tracking ouvertures/clics

**Chat site web** :
- Intercom / Drift
- Chatbot ino-service.ai (eat your own dog food! 🐕)

**Signatures email** :
- WiseStamp / HubSpot Email Signature
- Avec CTA cliquable

---

## ✅ CHECKLIST MISE EN PLACE

Pour implémenter ces formulaires :

- [ ] Intégrer formulaire court sur homepage ino-service.ai
- [ ] Configurer auto-répondeur immédiat
- [ ] Créer modèles emails dans CRM
- [ ] Imprimer fiche qualification (1 par commercial)
- [ ] Former équipe sur scoring BANT
- [ ] Tester séquence de relance
- [ ] Créer tableau de bord Google Sheets partagé
- [ ] Définir routine de mise à jour quotidienne

---

**Besoin de personnaliser ces formulaires pour votre équipe ?**
**Questions sur l'intégration technique ?**

→ Contactez l'équipe : equipe@ino-service.ai
