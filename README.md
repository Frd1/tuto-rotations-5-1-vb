# Rotations 5-1

Outil pour apprendre les placements du système 5-1 au volley, avec ou sans libéro.
Site statique : aucun build, tout est dans `index.html`.

## Tester en local

`python3 -m http.server 8000` puis http://localhost:8000

## Modifier les placements

Dans `index.html`, en mètres : x de 0 (gauche) à 9 (droite), y de 0 (filet) à 9 (ligne de fond).

- `REC` : réception, une ligne par position du passeur. `D` = libéro ou central arrière, `C` = central avant.
- `SRV` : placement strict quand on sert, par zone.
- `T` : base, défense et attaque. `RF`/`RB` = réceptionneur avant/arrière, `CF` = central avant,
  `XF`/`XB` = passeur ou pointu avant/arrière, `PtF`/`PtB` = pointu avant/arrière.
- `ORD` : ordre de rotation. `explain` : textes affichés au joueur (à adapter si un placement change).

En réception, respecter l'ordre de rotation : 4 < 3 < 2 et 5 < 6 < 1 en x ; 4 devant 5, 3 devant 6, 2 devant 1 en y.
