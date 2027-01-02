# Databricks notebook source
# Template for an isolated ADLS lab directory. Provision storage access separately.
from pyspark.sql import functions as F
from pyspark.sql.window import Window

dbutils.widgets.text('lake_root','')
root = dbutils.widgets.get('lake_root').rstrip('/')
assert root.startswith('abfss://') and root.endswith('/oe-commerce-lab')
raw = spark.read.option('header',True).schema(
    'order_id long, day date, city string, state string, egp long'
).csv(root+'/input/orders.csv')
unique = raw.dropDuplicates().withColumn('versions', F.count('*').over(Window.partitionBy('order_id')))
valid = F.coalesce((F.col('versions')==1) & (F.col('egp')>0) &
                   F.col('state').isin('paid','refunded'),F.lit(False))
silver = unique.where(valid).drop('versions')
review = unique.where(~valid)
gold = silver.groupBy('day','city').agg(
    F.count('*').alias('orders'),
    F.sum(F.when(F.col('state')=='refunded',F.col('egp')).otherwise(0)).alias('refunded_egp'),
    F.sum(F.when(F.col('state')=='paid',F.col('egp')).otherwise(0)).alias('net_egp'))
assert silver.count()+review.count()==unique.count()
for layer,df in [('bronze',raw),('review',review),('silver',silver),('gold',gold)]:
    df.write.format('delta').mode('overwrite').save(root+'/'+layer)
