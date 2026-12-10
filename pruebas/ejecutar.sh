#!/bin/zsh
# Ejecutar con:  zsh pruebas/ejecutar.sh   (desde la carpeta del repositorio de GRNT en el iMac)
cd "$(dirname "$0")" || exit 1
. ~/herramientas/entorno.sh
firebase emulators:exec --only firestore --project demo-grnt --config firebase.json "node pruebas-reglas.mjs" | tee resultado-reglas.txt
