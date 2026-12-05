cd "$(dirname "$0")"; REF=../../referencias/referencia_traco_pb.jpg
for n in $(cut -f1 lista.tsv); do
  [ -f $n.png ] && continue
  EXTRA=""; [ $n = vitoria_larga ] && EXTRA="-i ref_arauto.jpg"
  codex exec --skip-git-repo-check --sandbox workspace-write -i $REF $EXTRA - < p_$n.txt > log_$n.txt 2>&1 &
done; wait; echo FIM; ls *.png
