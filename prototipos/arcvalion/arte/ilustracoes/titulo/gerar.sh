cd "$(dirname "$0")"; REF=../../referencias/referencia_traco_pb.jpg
for n in capa_titulo_a capa_titulo_b; do [ -f $n.png ] || codex exec --skip-git-repo-check --sandbox workspace-write -i $REF - < p_$n.txt > log_$n.txt 2>&1 & done
[ -f titulo_arcvalion.png ] || codex exec --skip-git-repo-check --sandbox workspace-write - < p_titulo_arcvalion.txt > log_titulo_arcvalion.txt 2>&1 &
wait; echo FIM; ls *.png
