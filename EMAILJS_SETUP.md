# Configuration EmailJS pour le formulaire de contact

## Étapes à suivre

### 1. Créer un compte EmailJS
- Allez sur https://www.emailjs.com/
- Créez un compte gratuit (100 emails/mois)

### 2. Configurer le service email
1. Connectez-vous à votre compte EmailJS
2. Allez dans **Email Services**
3. Cliquez sur **Add New Service**
4. Choisissez **Gmail** (ou autre)
5. Connectez votre compte Gmail (mehdiyousfipro@gmail.com)
6. Notez le **Service ID** (ex: service_abc123)

### 3. Créer un template d'email
1. Allez dans **Email Templates**
2. Cliquez sur **Create New Template**
3. Configurez le template comme suit :

**Subject:** Nouveau message de {{from_name}} - Portfolio

**Content:**
```
Nouveau message depuis votre portfolio :

Nom: {{from_name}}
Email: {{from_email}}
Type de projet: {{subject}}

Message:
{{message}}
```

4. Dans les paramètres :
   - **To Email:** mehdiyousfipro@gmail.com
5. Notez le **Template ID** (ex: template_xyz789)

### 4. Récupérer votre Public Key
1. Allez dans **Account** > **General**
2. Copiez votre **Public Key** (ex: abcd1234efgh5678)

### 5. Configurer les variables d'environnement
Modifiez le fichier `.env` à la racine du projet :

```env
VITE_EMAILJS_SERVICE_ID=votre_service_id
VITE_EMAILJS_TEMPLATE_ID=votre_template_id
VITE_EMAILJS_PUBLIC_KEY=votre_public_key
```

### 6. Tester le formulaire
1. Lancez le projet : `npm run dev`
2. Allez sur la section Contact
3. Remplissez et envoyez le formulaire
4. Vérifiez votre boîte email (mehdiyousfipro@gmail.com)

## Important pour la mise en production

Quand vous déployez sur Vercel/Netlify :
1. Allez dans les paramètres de votre projet
2. Ajoutez les variables d'environnement :
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

## Sécurité
- Le fichier `.env` est déjà dans `.gitignore` (ne sera pas poussé sur GitHub)
- Les clés publiques EmailJS sont conçues pour être utilisées côté client
- EmailJS limite automatiquement les envois pour éviter les abus

## Support
- Documentation: https://www.emailjs.com/docs/
- Dashboard: https://dashboard.emailjs.com/
