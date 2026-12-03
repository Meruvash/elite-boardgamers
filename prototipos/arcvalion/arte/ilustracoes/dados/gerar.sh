cd "$(dirname "$0")"; REF=../../referencias/referencia_traco_pb.jpg
[ -f d20_neutro.png ] || codex exec --skip-git-repo-check --sandbox workspace-write -i $REF - < p_d20_neutro.txt > log_neutro.txt 2>&1
for f in e_*.txt; do n=${f#e_}; n=${n%.txt}; [ -f $n.png ] || codex exec --skip-git-repo-check --sandbox workspace-write -i d20_neutro.png - < $f > log_$n.txt 2>&1 & done; wait
echo FIM; ls *.png | wc -l
