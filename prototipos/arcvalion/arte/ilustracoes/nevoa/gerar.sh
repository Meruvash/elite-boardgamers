cd "$(dirname "$0")"
for l in $(cut -f1,2 lista.tsv | tr '\t' ':'); do n=${l%%:*}; k=${l##*:}
  [ -f $n.png ] && continue
  REF=../../referencias/referencia_traco_pb.jpg; [ $k = icone ] && REF=../../referencias/referencia_icone.png
  while [ $(jobs -r | wc -l) -ge 12 ]; do sleep 5; done
  codex exec --skip-git-repo-check --sandbox workspace-write -i $REF - < p_$n.txt > log_$n.txt 2>&1 &
done; wait; echo FIM; ls *.png | wc -l
