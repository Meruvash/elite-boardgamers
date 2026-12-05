cd "$(dirname "$0")"; REF=../../referencias/referencia_traco_pb.jpg
gera(){ n=$1; r=$2; rm -f $n.png; timeout 1500 codex exec --skip-git-repo-check --sandbox workspace-write -i $REF -i ref_$r.jpg - < p_$n.txt > log_$n.txt 2>&1; }
# duas por vez
while read -r a ra _ && read -r b rb _; do gera $a $ra & gera $b $rb & wait; done < lista.tsv
echo FIM; ls *.png
