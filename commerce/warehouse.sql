-- Each source row represents a complete order. Keep one copy per identical row.
create view ranked as
select *, row_number() over (
  partition by order_id,day,city,state,egp order by rowid
) as occurrence from bronze;
create view duplicates as select * from ranked where occurrence > 1;
create view checked as
select *, count(*) over (partition by order_id) as versions
from ranked where occurrence=1;
create view review as select * from checked
where versions<>1 or egp is null or egp<=0 or state not in ('paid','refunded');
create table silver as
select order_id,day,city,state,egp from checked
where versions=1 and egp>0 and state in ('paid','refunded');
create unique index order_key on silver(order_id);
create table gold as
select day,city,count(*) as orders,
       sum(case when state='refunded' then egp else 0 end) as refunded_egp,
       sum(case when state='paid' then egp else 0 end) as net_egp
from silver group by day,city;
