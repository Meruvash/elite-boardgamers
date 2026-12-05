cd "$(dirname "$0")"
# Gera em pares (com muitos codex ao mesmo tempo, as conexões travam em "Reconnecting").
R=../../referencias/referencia_traco_pb.jpg
falta=$(cut -f1 lista.tsv | while read n; do [ -f $n.png ] || echo $n; done)
set -- $falta
while [ $# -gt 0 ]; do
  for n in $1 $2; do [ -n "$n" ] && timeout 1500 codex exec --skip-git-repo-check --sandbox workspace-write -i $R - < p_$n.txt > log_$n.txt 2>&1 & done
  wait; shift; [ $# -gt 0 ] && shift
done; echo FIM; ls *.png | wc -l
