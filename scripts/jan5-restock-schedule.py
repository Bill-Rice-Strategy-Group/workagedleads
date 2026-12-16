# Usage (from repo root): REPLY_TO=<addr> TEST_TO=<addr> python3 scripts/jan5-restock-schedule.py test|schedule
import json,os,sys,time,urllib.request,urllib.parse
D="content/campaigns/jan5-restock-2027-01-05/"
REPLY_TO=os.environ["REPLY_TO"]; mode=sys.argv[1]
html=open(D+"email.html").read(); text="".join(open(D+"email.txt").readlines()[3:])
def call(m,p,b=None):
    time.sleep(0.6)
    r=urllib.request.Request("https://api.resend.com"+p,method=m,data=json.dumps(b).encode() if b is not None else None,headers={"Authorization":"Bearer re_dummy","Content-Type":"application/json","User-Agent":"python-client"})
    with urllib.request.urlopen(r) as x: return json.loads(x.read() or b"{}")
if mode=="test":
    seg=call("POST","/segments",{"name":"TEST — Jan 5 restock story"})["id"]
    call("POST",f"/contacts/{urllib.parse.quote(os.environ['TEST_TO'])}/segments/{seg}")
else:
    seg="231807c3-5d43-4759-a4c8-dfe83c8cc50c"
t=mode=="test"
b=call("POST","/broadcasts",{"segment_id":seg,"from":"Bill Rice <bill@workagedleads.com>","reply_to":REPLY_TO,
 "subject":("[TEST] " if t else "")+"Hank's January order","name":("TEST " if t else "")+"Jan 5 restock story — 2027-01-05","html":html,"text":text})
print("broadcast",b["id"])
print("send",call("POST",f"/broadcasts/{b['id']}/send",{} if t else {"scheduled_at":"2027-01-05T13:00:00Z"}))
