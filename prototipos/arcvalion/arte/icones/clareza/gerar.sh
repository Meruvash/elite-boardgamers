#!/bin/bash
# Uso: ./gerar.sh [id ...]   Gera os ícones de lista.tsv que ainda não existem (ou só os ids dados), 10 em paralelo.
cd "$(dirname "$0")"
EST=$(sed -n '/^```text/,/^```$/p' ESTILO.md | sed '1d;$d')
declare -A COR=([red]='deep crimson red' [blue]='bright royal blue' [green]='fresh leaf green' [gold]='warm golden yellow' [purple]='rich violet purple' [grey]='neutral stone grey')
n=0
while IFS=$'\t' read id fam ideia; do
  [ -z "$id" ] && continue
  if [ $# -gt 0 ]; then [[ " $* " == *" $id "* ]] || continue; rm -f $id.png; else [ -f $id.png ] && continue; fi
  if [ -f ref_estilo.png ]; then REF="-i ref_estilo.png"; PRE="The attached image is the STYLE reference: match exactly its outline weight, flat two-tone shading, highlight, proportions and framing, but draw a completely different symbol."; else REF=""; PRE=""; fi
  E="$EST"; [ "$fam" = purple ] && E="${EST//pure magenta (#FF00FF)/pure bright green (#00FF00)} The background MUST be pure green #00FF00 (not magenta, ignore the reference background)."
  printf '%s\n' "Use your image generation tool to create ONE square image 1024x1024 and save it in the current directory as $id.png. Only use the image generator, then save the file. $PRE" "Symbol: $ideia. Main color: ${COR[$fam]} (white allowed for flags/highlights). $E" > p_$id.txt
  codex exec --skip-git-repo-check --sandbox workspace-write $REF - < p_$id.txt > log_$id.txt 2>&1 &
  n=$((n+1)); [ $((n % 10)) -eq 0 ] && wait
done < lista.tsv; wait; ls *.png 2>/dev/null | grep -v ref_estilo | wc -l
