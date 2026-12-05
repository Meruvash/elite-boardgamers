cd "$(dirname "$0")"; REF=../../referencias/referencia_traco_pb.jpg
for n in $(cut -f1 lista.tsv); do
  rm -f $n.png
  timeout 1500 codex exec --skip-git-repo-check --sandbox workspace-write -i $REF -i ref_arauto.jpg - < p_$n.txt > log_$n.txt 2>&1
done; echo FIM; ls *.png
