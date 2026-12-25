# Relier le nom de domaine à l'appli (après l'achat, le 28-29 décembre)

Objectif : qu'un lien `https://<domaine>/gym.html?invite=CODE` (QR de la Carte de Dompteur, invitations) ouvre directement l'appli quand elle est installée, et la version web sinon.

Déjà prêt dans l'appli :
- le lien `gymonsters://invite/CODE` ouvre l'appli (iPhone et Android) ;
- l'appli lit le code d'invitation et la source (`?src=`) de tout lien qui l'ouvre.

À faire une fois le domaine acheté :
1. Mettre le site sur le domaine (GitHub Pages, domaine personnalisé) et remplacer `CARTE_URL` dans `src/carte.js` et `webRet()` dans `src/shim.js`.
2. Poser les deux fichiers de `domaine/.well-known/` à la racine du site :
   - `apple-app-site-association` : remplacer `TEAMID` par l'identifiant d'équipe Apple (compte développeur) ;
   - `assetlinks.json` : coller l'empreinte SHA-256 de la clé de signature (Play Console > Intégrité de l'appli).
3. iOS : ajouter la capacité « Associated Domains » avec `applinks:<domaine>` dans Xcode.
4. Android : ajouter dans `AndroidManifest.xml`, sous l'activité principale :
   ```xml
   <intent-filter android:autoVerify="true">
     <action android:name="android.intent.action.VIEW" />
     <category android:name="android.intent.category.DEFAULT" />
     <category android:name="android.intent.category.BROWSABLE" />
     <data android:scheme="https" android:host="<domaine>" android:pathPrefix="/gym.html" />
   </intent-filter>
   ```
