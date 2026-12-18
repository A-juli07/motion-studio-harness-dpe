import json,sys
t=json.load(open(sys.argv[1]+'/tempo.json')); c=list(t['cenas'].items())+[('fim',t['dur'])]
so=sys.argv[2:] 
out=[]
for (k,a),(_,b) in zip(c,c[1:]):
    if k=='00_vinheta' or (so and k not in so): continue
    out+= [round(a+(b-a)*.5,2), round(b-.35,2)]
print(' '.join(map(str,out)))
