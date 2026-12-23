# Gymonsters — appli mobile (iOS et Android)

L'appli embarque le jeu public (`gym.html`) avec Capacitor. Rien des applis de Fré, Oli et Darli n'y entre.

## Mettre à jour l'appli après une modif du jeu
```
cd mobile
npm ci
npm run sync        # recopie gym.html + images dans www/, puis dans android/ et ios/
```
Le contrôle GitHub « Appli mobile » compile Android et iOS à chaque modif et fournit un APK de test.

## Ce qui est déjà prêt
- Identifiant : `com.gymonsters.app` (définitif une fois publié : à valider avant le premier envoi).
- Nom affiché : Gymonsters. Version 0.9.0 (bêta). Portrait seul. Langue : français.
- Icônes iOS et Android (adaptatives), écrans de démarrage, icône Play 512 et bannière 1024×500 dans `store/`.
  Tout se régénère avec `python3 make_assets.py`.
- Supabase est embarqué (plus de CDN). Les liens des e-mails (confirmation, mot de passe) ouvrent la version web.
- iOS : `ITSAppUsesNonExemptEncryption = false` (pas de question export à chaque envoi).

## À faire le 28-29 décembre (après création des comptes)
1. Google Play : créer l'appli « Gymonsters », générer la clé d'envoi, construire l'AAB signé, test fermé 12+ testeurs.
2. Apple : créer l'identifiant `com.gymonsters.app`, l'appli dans App Store Connect, puis construire sur Mac
   ou via GitHub Actions (macOS) avec le certificat en secret, et envoyer sur TestFlight.
3. Plus tard : liens profonds (carte de dompteur, invitations) une fois le domaine acheté.
