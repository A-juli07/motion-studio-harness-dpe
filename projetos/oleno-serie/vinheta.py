import json,sys
d=sys.argv[1]; V=3.6
t=json.load(open(d+'/tempo.json'))
if '00_vinheta' in t['cenas']: sys.exit('ja tem vinheta')
t['cenas']={'00_vinheta':0.0,**{k:round(v+V,2) for k,v in t['cenas'].items()}}
t['falas']={k:round(v+V,2) for k,v in t['falas'].items()}
t['dur']=round(t['dur']+V,2)
json.dump(t,open(d+'/tempo.json','w'))
b=json.load(open(d+'/beats.json')); beat=b['beat']
n=int(t['dur']/beat+1e-6); b['beats']=[round(i*beat,2) for i in range(n+1)]
b['scene_cuts']=list(t['cenas'].values())[1:]
json.dump(b,open(d+'/beats.json','w'),indent=1)
print(d,t['dur'])
