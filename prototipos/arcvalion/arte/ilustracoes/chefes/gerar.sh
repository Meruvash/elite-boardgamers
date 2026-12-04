cd "$(dirname "$0")"
while IFS=$'\t' read n ref rest; do
  [ -f $n.png ] && continue
  codex exec --skip-git-repo-check --sandbox workspace-write -i ../../monstros/bestiario/$ref.png - < p_$n.txt > log_$n.txt 2>&1 &
done < lista.tsv; wait; echo FIM; ls *.png | wc -l
