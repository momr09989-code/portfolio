"""Generate a deterministic, synthetic order ledger and its audit trail."""
from pathlib import Path
import csv
import json
import random
import sqlite3

ROOT = Path(__file__).resolve().parent
CITIES = ['Cairo', 'Giza', 'Alexandria']
SCHEMA = ['order_id','day','city','state','egp']

def synthetic():
    rng = random.Random(109)
    records = []
    for i in range(1, 241):
        records.append((1000+i, f'2026-11-{1+(i-1)//8:02}', rng.choice(CITIES),
                        'refunded' if i % 13 == 0 else 'paid',
                        None if i % 47 == 0 else rng.randrange(4, 58)*25))
    return records + records[:6]

def export(name, rows):
    with (ROOT / name).open('w', newline='', encoding='utf-8') as out:
        csv.writer(out,lineterminator='\n').writerows(rows)

def build():
    raw = synthetic()
    export('orders.csv', [SCHEMA] + raw)
    db = sqlite3.connect(':memory:')
    db.execute('create table bronze(order_id integer,day text,city text,state text,egp integer)')
    db.executemany('insert into bronze values(?,?,?,?,?)',raw)
    db.executescript((ROOT/'warehouse.sql').read_text())
    n = lambda table: db.execute('select count(*) from '+table).fetchone()[0]
    assert n('bronze') == n('silver') + n('review') + n('duplicates')
    assert n('silver') == len({r[0] for r in raw if r[4] is not None})
    query = db.execute('select * from gold order by day,city')
    cols = [meta[0] for meta in query.description]
    daily = query.fetchall()
    export('daily_sales.csv',[cols]+daily)
    assert sum(r[4] for r in daily) == sum(r[4] for r in set(raw) if r[4] and r[3]=='paid')
    audit = {table:n(table) for table in ['bronze','duplicates','silver','review']}
    print(audit, 'net EGP',sum(r[4] for r in daily))
    (ROOT/'report.json').write_text(json.dumps(dict(audit=audit,daily=daily),separators=(',',':'))+'\n')
    db.close()

if __name__=='__main__':
    build()
