# Leçon de tunisien

Application pour apprendre l'arabe tunisien en français, par leçons de 5, 10, 20 minutes ou plus. Elle s'installe sur l'écran d'accueil et fonctionne sans internet.

**Ouvrir l'application : https://sleyzix.github.io/lecon-de-tunisien/**

## Installer sur iPhone

1. Ouvrir l'adresse ci-dessus dans Safari.
2. Toucher Partager, puis « Sur l'écran d'accueil ».
3. L'ouvrir une fois depuis l'icône avec internet. Ensuite, elle marche sans réseau.

La progression reste sur l'appareil.

## Modifier

Les phrases sont dans `source/contenu.js`, l'interface dans `source/index.html`. Pour refaire l'application :

    python3 source/hors-connexion.py && python3 source/site.py
