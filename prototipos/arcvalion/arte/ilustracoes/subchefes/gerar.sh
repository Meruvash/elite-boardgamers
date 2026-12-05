cd "$(dirname "$0")"
R=../../referencias/referencia_traco_pb.jpg
while IFS=$'\t' read n rest; do
  [ -f $n.png ] && continue
  codex exec --skip-git-repo-check --sandbox workspace-write -i $R - < p_$n.txt > log_$n.txt 2>&1 &
done < lista.tsv; wait; echo FIM; ls *.png | wc -l
