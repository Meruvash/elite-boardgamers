cd "$(dirname "$0")"; REF=../../referencias/referencia_traco_pb.jpg
for n in $(cut -f1 lista.tsv); do
  [ -f $n.png ] && continue
  while [ $(jobs -r | wc -l) -ge 10 ]; do sleep 5; done
  codex exec --skip-git-repo-check --sandbox workspace-write -i $REF - < p_$n.txt > log_$n.txt 2>&1 &
done; wait; echo FIM; ls *.png | wc -l
