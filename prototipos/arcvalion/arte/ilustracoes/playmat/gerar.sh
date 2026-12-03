cd "$(dirname "$0")"; REF=../../referencias/referencia_traco_pb.jpg
for f in p_*.txt; do n=${f#p_}; n=${n%.txt}; [ -f $n.png ] || codex exec --skip-git-repo-check --sandbox workspace-write -i $REF - < $f > log_$n.txt 2>&1 & done; wait
for f in e_*.txt; do n=${f#e_}; n=${n%.txt}; b=$(head -1 $f); [ -f $n.png ] || tail -n +2 $f | codex exec --skip-git-repo-check --sandbox workspace-write -i $b.png - > log_$n.txt 2>&1 & done; wait
echo FIM; ls *.png | wc -l
