# Chatbot Voyage IA - CLAUDE.md

Architecture complète du projet Chatbot Voyage IA :
- Voiceflow (chatbot conversationnel)
- Make.com (webhook et automatisation)
- Google Docs (stockage des conversations)

## Structure du Payload JSON (7 champs)
```json
{
  "statut": "solo|couple|famille",
  "destination_choisie": "string",
  "destinations_suggerees": ["string"],
  "budget": "number (string)",
  "intervalle_prix": "serré|confort|luxe",
  "date_conversation": "ISO 8601",
  "session_id": "string"
}
```

## Flow Voiceflow détaillé
1. Message d'accueil
2. Question statut (Choice: solo/couple/famille)
3. Question budget (Capture text/number)
4. Question intervalle de prix (Choice: serré/confort/luxe)
5. Logique de suggestions (Condition + destinations selon statut + intervalle_prix)
6. Confirmation destination choisie (Choice)
7. Récapitulatif avant envoi (Speak block)
8. Bloc API Request configuré (POST + 7 champs + secret token)
9. Message de confirmation après envoi
10. Gestion des réponses non comprises

## Configuration Make.com
- Webhook Custom avec validation du header X-Secret-Token
- Data Structure avec les 7 champs typés
- Module Google Docs : "Append a paragraph to a document"
- Mapping des variables dans le paragraphe de destination

## Format Google Docs
```
=== NOUVELLE CONVERSATION ===
Statut voyageur    : [statut]
Destination choisie: [destination_choisie]
Suggestions faites : [destinations_suggerees.join(', ')]
Budget total       : [budget] EUR
Intervalle de prix : [intervalle_prix]
Session ID         : [session_id]
[date_conversation]
---------------------------------------------------
```

## Tests E2E manuels (5 profils)
1. Famille + luxe + 8000€ → Maldives
2. Couple + confort + 3000€ → Portugal
3. Solo + serré + 800€ → Maroc
4. Famille + confort + 4000€ → Grèce
5. Solo + luxe + 6000€ → Japon

## Points de vigilance
- Le fichier .env ne doit jamais être commitét
- Vérifier que le scénario Make.com est en mode ON
- Valider le mapping des variables Make.com → Google Docs
- Respecter les types dans la Data Structure (Array > Text pour destinations_suggerees)
- Gérer les timeouts et erreurs réseau dans les scripts